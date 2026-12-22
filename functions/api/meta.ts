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

  if (!env.META_CAPI_TOKEN || !tracking.metaPixelId) return respond(503)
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
      headers: { Authorization: `Bearer ${env.META_CAPI_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: [event] }),
      redirect: 'error',
    })
    const result = await response.json()
    return respond(response.ok && result.events_received === 1 ? 204 : 502)
  } catch {
    return respond(502)
  }
}
