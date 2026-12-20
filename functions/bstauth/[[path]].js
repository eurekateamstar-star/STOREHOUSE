// 有些機關網路（例如消防局）會擋 *.workers.dev。
// 網頁連不到 Worker 時改打同網域的 /bstauth/...，由這裡轉送到 Worker（不保存任何資料）。
const WORKER = 'https://bst-auth.eurekateamstar.workers.dev';
export async function onRequest({ request, params }) {
  const u = new URL(request.url);
  const path = Array.isArray(params.path) ? params.path.join('/') : (params.path || '');
  const h = new Headers(request.headers);
  h.delete('host');
  const ip = request.headers.get('CF-Connecting-IP'); if (ip) h.set('X-Bst-Client-IP', ip);
  const r = await fetch(WORKER + '/' + path + u.search, {
    method: request.method, headers: h, redirect: 'manual',
    body: ['GET', 'HEAD'].includes(request.method) ? undefined : await request.arrayBuffer()
  });
  return new Response(r.body, { status: r.status, headers: r.headers });
}
