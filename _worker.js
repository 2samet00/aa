const CANONICAL = 'ankarakepcekiralik.com';
const OLD_HOSTS = [`www.${CANONICAL}`, 'ankarakanalkiralikkepce.com', 'www.ankarakanalkiralikkepce.com'];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const duzHttp = url.hostname === CANONICAL && url.protocol === 'http:';
    if (duzHttp || OLD_HOSTS.includes(url.hostname)) {
      url.hostname = CANONICAL;
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }
    // Assets katmanı /sayfa -> sayfa.html eşlemesini kendisi yapar
    const res = await env.ASSETS.fetch(request);
    if (res.status !== 404) return res;
    // _headers 404'lere de 1 yıllık önbellek veriyor; yayın anındaki geçici 404 tarayıcıda kalmasın
    const notFound = new Response(res.body, res);
    notFound.headers.set('Cache-Control', 'no-store');
    return notFound;
  }
};
