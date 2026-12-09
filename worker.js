// Cloudflare Worker: siteden gelen siparişi Telegram botuna iletir.
// Ayarlar (Worker > Settings > Variables and Secrets):
//   BOT_TOKEN  (Secret)  : BotFather'ın verdiği token
//   CHAT_ID    (Secret)  : senin Telegram chat id'n
//   ALLOWED_ORIGIN (Text): https://KULLANICIADI.github.io
export default {
  async fetch(req, env) {
    const cors = {
      "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST") return new Response("Method not allowed", { status: 405, headers: cors });
    if (req.headers.get("Origin") !== env.ALLOWED_ORIGIN)
      return new Response("Forbidden", { status: 403, headers: cors });

    let text = "";
    try { text = String((await req.json()).text || "").trim(); } catch (e) {}
    if (!text || text.length > 1500) return new Response("Bad request", { status: 400, headers: cors });

    const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: env.CHAT_ID, text: "🧱 YENİ SİPARİŞ\n\n" + text }),
    });
    return new Response(r.ok ? "ok" : "error", { status: r.ok ? 200 : 502, headers: cors });
  },
};
