export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname === "/mod") {
      const m = await env.CODIGOS.get(u.searchParams.get("codigo") || "-");
      return m ? new Response(m) : new Response("nao achei", { status: 404 });
    }
    if (u.pathname === "/admin" && req.method === "POST") {
      if (!env.SENHA || req.headers.get("Authorization") !== env.SENHA)
        return new Response("negado", { status: 401 });
      const { codigo, nome, url } = await req.json();
      if (!codigo || !nome?.endsWith(".dll") || !url?.startsWith("https://"))
        return new Response("dados invalidos", { status: 400 });
      await env.CODIGOS.put(codigo, JSON.stringify({ nome, url }));
      return new Response("ok");
    }
    return new Response("nada aqui", { status: 404 });
  }
};
