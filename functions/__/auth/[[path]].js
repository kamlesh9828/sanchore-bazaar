/**
 * Same-origin Firebase Auth helper proxy for redirect sign-in.
 * Browser requests stay on sanchorebazaar.bg5.net while Firebase serves
 * the official helper endpoints from the project's firebaseapp.com domain.
 */
export async function onRequest({ request }) {
  const incomingUrl = new URL(request.url);
  const upstreamUrl = new URL(request.url);
  upstreamUrl.protocol = "https:";
  upstreamUrl.hostname = "sanchore-bazaar.firebaseapp.com";
  upstreamUrl.port = "";

  const upstreamRequest = new Request(upstreamUrl.toString(), request);
  const upstreamResponse = await fetch(upstreamRequest);
  const responseHeaders = new Headers(upstreamResponse.headers);

  // Keep any helper redirects on the public website origin.
  const location = responseHeaders.get("Location");
  if (location) {
    try {
      const redirectUrl = new URL(location, upstreamUrl);
      if (redirectUrl.hostname === "sanchore-bazaar.firebaseapp.com") {
        redirectUrl.protocol = incomingUrl.protocol;
        redirectUrl.host = incomingUrl.host;
        responseHeaders.set("Location", redirectUrl.toString());
      }
    } catch (_) {
      // Preserve an opaque Location header unchanged.
    }
  }

  return new Response(upstreamResponse.body, {
    status: upstreamResponse.status,
    statusText: upstreamResponse.statusText,
    headers: responseHeaders
  });
}
