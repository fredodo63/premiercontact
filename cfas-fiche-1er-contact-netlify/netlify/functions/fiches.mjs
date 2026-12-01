import { getStore } from "@netlify/blobs";

const STORE_NAME = "cfas-fiches-contact";
const KEY_NAME = "fiches_v1";

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

function isAuthorized(req) {
  const expectedPassword = Netlify.env.get("APP_PASSWORD");
  if (!expectedPassword) return true;
  const provided = req.headers.get("x-app-password") || "";
  return provided === expectedPassword;
}

export default async (req) => {
  try {
    if (!isAuthorized(req)) {
      return jsonResponse({ error: "Mot de passe requis ou incorrect." }, 401);
    }

    const store = getStore(STORE_NAME);
    const method = req.method.toUpperCase();

    if (method === "GET") {
      const rows = (await store.get(KEY_NAME, { type: "json" })) || [];
      return jsonResponse({ rows });
    }

    if (method === "POST") {
      const payload = await req.json();
      const rows = (await store.get(KEY_NAME, { type: "json" })) || [];
      const record = {
        ...payload,
        id: crypto.randomUUID(),
        updatedAt: new Date().toISOString()
      };
      rows.push(record);
      await store.setJSON(KEY_NAME, rows);
      return jsonResponse({ rows, record }, 201);
    }

    if (method === "PUT") {
      const payload = await req.json();
      const rows = (await store.get(KEY_NAME, { type: "json" })) || [];
      const idx = rows.findIndex((r) => r.id === payload.id);
      if (idx === -1) {
        return jsonResponse({ error: "Fiche introuvable." }, 404);
      }
      rows[idx] = {
        ...payload,
        updatedAt: new Date().toISOString()
      };
      await store.setJSON(KEY_NAME, rows);
      return jsonResponse({ rows, record: rows[idx] });
    }

    if (method === "DELETE") {
      const url = new URL(req.url);
      const id = url.searchParams.get("id");
      if (!id) {
        return jsonResponse({ error: "Identifiant manquant." }, 400);
      }
      const rows = (await store.get(KEY_NAME, { type: "json" })) || [];
      const nextRows = rows.filter((r) => r.id !== id);
      await store.setJSON(KEY_NAME, nextRows);
      return jsonResponse({ rows: nextRows });
    }

    return jsonResponse({ error: "Méthode non autorisée." }, 405);
  } catch (err) {
    return jsonResponse(
      { error: "Erreur serveur Netlify Blobs : " + (err?.message || String(err)) },
      500
    );
  }
};
