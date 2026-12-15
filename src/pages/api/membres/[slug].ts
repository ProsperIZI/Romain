import type { APIRoute } from 'astro';
import { isAdminRequest } from '../../../lib/adminAuth';

export const prerender = false;

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const PUT: APIRoute = async ({ request, params, locals }) => {
  const { DB, ADMIN_PASSWORD } = locals.runtime.env;
  if (!(await isAdminRequest(request, ADMIN_PASSWORD))) {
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

  const { slug, prenom, nom, fonction, mandat, avatarSeed, photoUrl, bio, missions, ordre } = body;
  if (!slug || !prenom || !nom || !fonction || !mandat) {
    return json({ error: 'Champs obligatoires manquants.' }, 400);
  }

  try {
    const result = await DB.prepare(
      `UPDATE membres
       SET slug = ?1, prenom = ?2, nom = ?3, fonction = ?4, mandat = ?5,
           avatar_seed = ?6, photo_url = ?7, bio = ?8, missions = ?9, ordre = ?10, updated_at = datetime('now')
       WHERE slug = ?11`,
    )
      .bind(
        slug,
        prenom,
        nom,
        fonction,
        mandat,
        avatarSeed ?? '',
        photoUrl ?? '',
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
  const { DB, ADMIN_PASSWORD } = locals.runtime.env;
  if (!(await isAdminRequest(request, ADMIN_PASSWORD))) {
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
