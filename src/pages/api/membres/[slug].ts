import type { APIRoute } from 'astro';

export const prerender = false;

function isAuthorized(request: Request, ADMIN_TOKEN: string) {
  const auth = request.headers.get('authorization') ?? '';
  const token = auth.replace(/^Bearer\s+/i, '');
  return Boolean(ADMIN_TOKEN) && token === ADMIN_TOKEN;
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const PUT: APIRoute = async ({ request, params, locals }) => {
  const { DB, ADMIN_TOKEN } = locals.runtime.env;
  if (!isAuthorized(request, ADMIN_TOKEN)) {
    return json({ error: 'Non autorisé.' }, 401);
  }

  const currentSlug = params.slug;
  if (!currentSlug) return json({ error: 'Slug manquant.' }, 400);

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'JSON invalide.' }, 400);
  }

  const { slug, prenom, nom, fonction, mandat, avatarSeed, bio, missions, ordre } = body;
  if (!slug || !prenom || !nom || !fonction || !mandat) {
    return json({ error: 'Champs obligatoires manquants.' }, 400);
  }

  try {
    const result = await DB.prepare(
      `UPDATE membres
       SET slug = ?1, prenom = ?2, nom = ?3, fonction = ?4, mandat = ?5,
           avatar_seed = ?6, bio = ?7, missions = ?8, ordre = ?9, updated_at = datetime('now')
       WHERE slug = ?10`,
    )
      .bind(
        slug,
        prenom,
        nom,
        fonction,
        mandat,
        avatarSeed ?? '',
        bio ?? '',
        JSON.stringify(Array.isArray(missions) ? missions : []),
        typeof ordre === 'number' ? ordre : 999,
        currentSlug,
      )
      .run();

    if (result.meta.changes === 0) {
      return json({ error: 'Membre introuvable.' }, 404);
    }
  } catch (err) {
    const message = String((err as Error)?.message ?? err);
    if (message.includes('UNIQUE')) {
      return json({ error: `Un autre membre utilise déjà l'identifiant "${slug}".` }, 409);
    }
    return json({ error: 'Erreur lors de la mise à jour.' }, 500);
  }

  return json({ ok: true });
};

export const DELETE: APIRoute = async ({ request, params, locals }) => {
  const { DB, ADMIN_TOKEN } = locals.runtime.env;
  if (!isAuthorized(request, ADMIN_TOKEN)) {
    return json({ error: 'Non autorisé.' }, 401);
  }

  const slug = params.slug;
  if (!slug) return json({ error: 'Slug manquant.' }, 400);

  const result = await DB.prepare('DELETE FROM membres WHERE slug = ?1').bind(slug).run();
  if (result.meta.changes === 0) {
    return json({ error: 'Membre introuvable.' }, 404);
  }
  return json({ ok: true });
};
