// Workers serves matching files directly. Keep missing URLs as real 404s.
export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    if (response.status !== 404) return response;
    return new Response(request.method === "HEAD" ? null : "Page not found", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  },
};
