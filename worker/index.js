// Cloudflare Worker in front of the static site.
// 1. Sends visitors on http:// or www.seotrendnow.online to https://seotrendnow.online
//    with a permanent 301 redirect, keeping the same page and query string, so Google
//    only ever sees one version of each URL.
// 2. Answers "410 Gone" for old pre-launch sample posts that were deleted on purpose,
//    so Google drops them from its index faster than with a plain 404.
// 3. Never lets a browser or the CDN keep a "not found" answer. Files in /_astro/ are
//    cached for a year, so a 404 caught during a deploy would otherwise stick around
//    and leave the page without its styles.
// Everything else is served straight from the built site in dist/.
const GONE = new Set([
  '/blog/google-business-profile-posts-that-get-clicks/',
  '/blog/when-not-to-redirect-a-pricing-page-lesson/',
  '/blog/schema-markup-for-medical-clinics/',
  '/blog/pre-migration-seo-checklist/',
]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isLive = url.hostname === 'seotrendnow.online' || url.hostname === 'www.seotrendnow.online';
    if (isLive && (url.protocol === 'http:' || url.hostname === 'www.seotrendnow.online')) {
      url.hostname = 'seotrendnow.online';
      url.protocol = 'https:';
      url.port = '';
      return Response.redirect(url.toString(), 301);
    }
    const path = url.pathname.endsWith('/') ? url.pathname : url.pathname + '/';
    if (GONE.has(path)) {
      // The asset server answers these paths with the site's normal "page not found"
      // page; reuse that page as the body and only change the status code.
      const notFound = await env.ASSETS.fetch(request);
      const headers = new Headers(notFound.headers);
      headers.set('X-Robots-Tag', 'noindex');
      return new Response(notFound.body, { status: 410, statusText: 'Gone', headers });
    }
    const res = await env.ASSETS.fetch(request);
    if (res.status === 404) {
      const headers = new Headers(res.headers);
      headers.set('Cache-Control', 'no-store');
      return new Response(res.body, { status: 404, statusText: 'Not Found', headers });
    }
    return res;
  },
};
