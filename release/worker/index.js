export default {
  async fetch(request, env) {
    if (!["GET", "HEAD"].includes(request.method)) {
      return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
    }

    const key = new URL(request.url).pathname.slice(1);
    const installer = key === "install.sh";
    if (!installer && !/^bin\/[a-f0-9]{64}\/pressure-(aarch64|x86_64)-apple-darwin$/.test(key)) {
      return new Response(null, { status: 404 });
    }

    const head = request.method === "HEAD";
    const object = head ? await env.RELEASES.head(key) : await env.RELEASES.get(key);
    if (!object) return new Response(null, { status: 404 });

    return new Response(head ? null : object.body, {
      headers: {
        "Content-Type": installer ? "text/plain; charset=utf-8" : "application/octet-stream",
        "Content-Length": String(object.size),
        "Cache-Control": installer ? "no-store" : "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
        ETag: object.httpEtag,
      },
    });
  },
};
