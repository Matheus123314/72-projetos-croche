import { metaEvents, tracking } from '../../src/config/tracking'

type Context = { request: Request; env: { META_CAPI_TOKEN?: string } }

export async function onRequestPost({ request, env }: Context) {
  const { headers } = request
  const { origin } = new URL(request.url)
  const respond = (status: number) => new Response(null, { status })
  if (headers.get('Origin') !== origin) return respond(403)
  if (headers.get('Content-Type') !== 'application/json') return respond(415)
  if (Number(headers.get('Content-Length')) > 256) return respond(413)
  const input = await request.json().catch(() => null)
  if (!metaEvents.includes(input?.event) || typeof input.id !== 'string' ||
      !/^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i.test(input.id)) return respond(400)

  const token = env.META_CAPI_TOKEN?.trim().replace(/^Bearer\s+/i, '').replace(/\s/g, '')
  if (!token || !tracking.metaPixelId) return respond(503)
  const cookie = (name: string) => headers.get('Cookie')?.split(';')
    .map(value => value.trim()).find(value => value.startsWith(name + '='))?.slice(name.length + 1, name.length + 501)
  const event = {
    event_name: input.event,
    event_id: input.id,
    event_time: Math.floor(Date.now() / 1000),
    action_source: 'website',
    event_source_url: origin + '/',
    user_data: {
      client_ip_address: headers.get('CF-Connecting-IP') ?? undefined,
      client_user_agent: headers.get('User-Agent') ?? undefined,
      fbp: cookie('_fbp'),
      fbc: cookie('_fbc'),
    },
  }
  try {
    const response = await fetch(`https://graph.facebook.com/v25.0/${tracking.metaPixelId}/events`, {
      method: 'POST',
      body: new URLSearchParams({ access_token: token, data: JSON.stringify([event]) }),
      redirect: 'manual',
    })
    const result = await response.json().catch(() => null)
    if (response.ok && result?.events_received === 1) return respond(204)
    // Never return the upstream error message, which can include credentials.
    const codes = [response.status, result?.error?.code, result?.error?.error_subcode]
      .filter(Number.isSafeInteger).join('-')
    return new Response(null, { status: 502, headers: { 'X-Meta-Status': codes } })
  } catch {
    return respond(504)
  }
}
