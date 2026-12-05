// Headers for server-side calls to hono-api (prudsk2next mail routes).
// hono-api rejects those routes without the shared secret. The secret must stay on the
// server: import this only from route handlers, never from a client component.
export function honoHeaders() {
  const secret = process.env.PRUDSK2NEXT_API_SECRET
  if (!secret) {
    console.error('PRUDSK2NEXT_API_SECRET is not set: hono-api will reject this request')
    return { 'Content-Type': 'application/json' }
  }
  return { 'Content-Type': 'application/json', 'x-prudsk2next-secret': secret }
}
