const CANONICAL = 'ankarakepcekiralik.com';
const OLD_HOSTS = [`www.${CANONICAL}`, 'ankarakanalkiralikkepce.com', 'www.ankarakanalkiralikkepce.com'];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (OLD_HOSTS.includes(url.hostname)) {
      url.hostname = CANONICAL;
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }
    // Assets katmanı /sayfa -> sayfa.html eşlemesini kendisi yapar
    return env.ASSETS.fetch(request);
  }
};
