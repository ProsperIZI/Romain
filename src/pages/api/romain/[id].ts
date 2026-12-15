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

  const id = Number(params.id);
  if (!id) return json({ error: 'Identifiant invalide.' }, 400);

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'JSON invalide.' }, 400);
  }

  const { titre, categorie, dateContexte, description } = body;
  if (!titre || !description || (categorie !== 'exploit' && categorie !== 'galere')) {
    return json({ error: 'Titre, description et catégorie (exploit/galere) sont obligatoires.' }, 400);
  }

  const result = await DB.prepare(
    `UPDATE romain_anecdotes
     SET titre = ?1, categorie = ?2, date_contexte = ?3, description = ?4, updated_at = datetime('now')
     WHERE id = ?5`,
  )
    .bind(titre, categorie, dateContexte ?? '', description, id)
    .run();

  if (result.meta.changes === 0) return json({ error: 'Entrée introuvable.' }, 404);
  return json({ ok: true });
};

export const DELETE: APIRoute = async ({ request, params, locals }) => {
  const { DB, ADMIN_PASSWORD } = locals.runtime.env;
  if (!(await isAdminRequest(request, ADMIN_PASSWORD))) {
    return json({ error: 'Non autorisé.' }, 401);
  }

  const id = Number(params.id);
  if (!id) return json({ error: 'Identifiant invalide.' }, 400);

  const result = await DB.prepare('DELETE FROM romain_anecdotes WHERE id = ?1').bind(id).run();
  if (result.meta.changes === 0) return json({ error: 'Entrée introuvable.' }, 404);
  return json({ ok: true });
};
