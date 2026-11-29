// Zero-dependency Claude call.
// Three providers, picked by LLM_PROVIDER:
//   anthropic (default) - api.anthropic.com, needs ANTHROPIC_API_KEY
//   gemini              - Google Gemini API (has a free tier), needs GEMINI_API_KEY.
//                         Model from GEMINI_MODEL (default gemini-3.5-flash-lite); config.json's model is ignored.
//   bedrock             - Amazon Bedrock, billed to AWS. Needs AWS credentials in the
//                         environment (AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, optional
//                         AWS_SESSION_TOKEN), as set by aws-actions/configure-aws-credentials,
//                         plus AWS_REGION.
import crypto from 'node:crypto';

export const provider = () => (process.env.LLM_PROVIDER || 'anthropic').toLowerCase();

// Returns a reason string if the chosen provider is missing what it needs, else null.
export function missingCredentials() {
  if (provider() === 'gemini') return process.env.GEMINI_API_KEY ? null : 'LLM_PROVIDER=gemini but GEMINI_API_KEY is not set';
  if (provider() === 'bedrock') {
    if (!process.env.AWS_ACCESS_KEY_ID || !process.env.AWS_SECRET_ACCESS_KEY) return 'LLM_PROVIDER=bedrock but AWS credentials are not set';
    if (!awsRegion()) return 'LLM_PROVIDER=bedrock but AWS_REGION is not set';
    return null;
  }
  return process.env.ANTHROPIC_API_KEY ? null : 'ANTHROPIC_API_KEY is not set';
}

export async function ask(model, system, user) {
  const p = provider();
  const call = p === 'bedrock' ? askBedrock : p === 'gemini' ? askGemini : askAnthropic;
  // One retry after a pause if the provider says we are going too fast or it is busy (free tiers do this).
  try { return await call(model, system, user); }
  catch (e) {
    if (!/LLM error[^0-9]*(429|503)/.test(e.message)) throw e;
    await new Promise(r => setTimeout(r, 30000));
    return call(model, system, user);
  }
}

// ---- Google Gemini ----

async function askGemini(_model, system, user) {
  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: 'user', parts: [{ text: user }] }],
      generationConfig: { maxOutputTokens: 8192 } // thinking tokens count against this too
    })
  });
  if (!res.ok) throw new Error('LLM error (gemini ' + model + ') ' + res.status + ' ' + (await res.text()));
  const data = await res.json();
  const parts = data.candidates?.[0]?.content?.parts || [];
  const text = parts.filter(p => p.text && !p.thought).map(p => p.text).join('\n');
  if (!text) throw new Error('LLM error (gemini ' + model + ') empty reply: ' + JSON.stringify(data).slice(0, 500));
  return text;
}

async function askAnthropic(model, system, user) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model, max_tokens: 3000, system, messages: [{ role: 'user', content: user }] })
  });
  if (!res.ok) throw new Error('LLM error ' + res.status + ' ' + (await res.text()));
  return textOf(await res.json());
}

// ---- Amazon Bedrock ----

const awsRegion = () => process.env.AWS_REGION || process.env.AWS_DEFAULT_REGION;

// config.json's "claude-haiku-5-5" becomes "eu.anthropic.claude-haiku-5-5".
// BEDROCK_MODEL overrides the whole ID; BEDROCK_PROFILE changes the prefix (eu, us, global, ...).
export function bedrockModelId(model) {
  if (process.env.BEDROCK_MODEL) return process.env.BEDROCK_MODEL;
  if (model.includes('anthropic.')) return model;
  return `${process.env.BEDROCK_PROFILE || 'eu'}.anthropic.${model}`;
}

async function askBedrock(model, system, user) {
  const region = awsRegion();
  const host = `bedrock-runtime.${region}.amazonaws.com`;
  const id = encodeURIComponent(bedrockModelId(model));
  const path = `/model/${id}/invoke`;
  const body = JSON.stringify({ anthropic_version: 'bedrock-2023-05-31', max_tokens: 3000, system, messages: [{ role: 'user', content: user }] });
  const headers = signV4({
    method: 'POST', host, region, service: 'bedrock', body,
    // SigV4 encodes each path segment again for every service except S3.
    canonicalPath: `/model/${encodeURIComponent(id)}/invoke`,
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    sessionToken: process.env.AWS_SESSION_TOKEN
  });
  const res = await fetch(`https://${host}${path}`, { method: 'POST', headers, body });
  if (!res.ok) throw new Error('LLM error (bedrock ' + bedrockModelId(model) + ' in ' + region + ') ' + res.status + ' ' + (await res.text()));
  return textOf(await res.json());
}

const sha256 = s => crypto.createHash('sha256').update(s, 'utf8').digest('hex');
const hmac = (key, s) => crypto.createHmac('sha256', key).update(s, 'utf8').digest();

// AWS Signature Version 4. Returns the headers to send, including Authorization.
export function signV4({ method, host, region, service, body = '', canonicalPath = '/', query = '', headers = {}, accessKeyId, secretAccessKey, sessionToken, date = new Date() }) {
  const amzDate = date.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const day = amzDate.slice(0, 8);
  const all = { ...headers, host, 'x-amz-date': amzDate };
  if (sessionToken) all['x-amz-security-token'] = sessionToken;
  const names = Object.keys(all).map(k => k.toLowerCase()).sort();
  const lower = Object.fromEntries(Object.entries(all).map(([k, v]) => [k.toLowerCase(), String(v).trim()]));
  const canonicalHeaders = names.map(n => `${n}:${lower[n]}\n`).join('');
  const signedHeaders = names.join(';');
  const canonicalRequest = [method, canonicalPath, query, canonicalHeaders, signedHeaders, sha256(body)].join('\n');
  const scope = `${day}/${region}/${service}/aws4_request`;
  const stringToSign = ['AWS4-HMAC-SHA256', amzDate, scope, sha256(canonicalRequest)].join('\n');
  const kSigning = hmac(hmac(hmac(hmac('AWS4' + secretAccessKey, day), region), service), 'aws4_request');
  const signature = crypto.createHmac('sha256', kSigning).update(stringToSign, 'utf8').digest('hex');
  const out = { ...all, authorization: `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}` };
  delete out.host; // fetch sets Host itself
  return out;
}

const textOf = data => data.content.filter(b => b.type === 'text').map(b => b.text).join('\n');
export const parseJson = t => JSON.parse(t.replace(/```json|```/g, '').trim());
