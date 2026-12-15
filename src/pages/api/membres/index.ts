import type { APIRoute } from 'astro';
import { getAllMembres } from '../../../data/membres';
import { isAdminRequest } from '../../../lib/adminAuth';

export const prerender = false;

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const GET: APIRoute = async ({ request, locals }) => {
  const { DB, ADMIN_PASSWORD } = locals.runtime.env;
  if (!(await isAdminRequest(request, ADMIN_PASSWORD))) {
    return json({ error: 'Non autorisé.' }, 401);
  }
  const membres = await getAllMembres(DB);
  return json({ membres });
};

export const POST: APIRoute = async ({ request, locals }) => {
  const { DB, ADMIN_PASSWORD } = locals.runtime.env;
  if (!(await isAdminRequest(request, ADMIN_PASSWORD))) {
    return json({ error: 'Non autorisé.' }, 401);
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'JSON invalide.' }, 400);
  }

  const { slug, prenom, nom, fonction, mandat, avatarSeed, photoUrl, bio, missions, ordre } = body;
  if (!slug || !prenom || !nom || !fonction || !mandat) {
    return json({ error: 'Champs obligatoires manquants (slug, prénom, nom, fonction, mandat).' }, 400);
  }

  try {
    await DB.prepare(
      `INSERT INTO membres (slug, prenom, nom, fonction, mandat, avatar_seed, photo_url, bio, missions, ordre)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10)`,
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
      )
      .run();
  } catch (err) {
    const message = String((err as Error)?.message ?? err);
    if (message.includes('UNIQUE')) {
      return json({ error: `Un membre avec l'identifiant "${slug}" existe déjà.` }, 409);
    }
    return json({ error: 'Erreur lors de la création.' }, 500);
  }

  return json({ ok: true }, 201);
};
