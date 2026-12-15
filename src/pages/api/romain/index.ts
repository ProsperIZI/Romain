import type { APIRoute } from 'astro';
import { getAllAnecdotes } from '../../../data/romain';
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
  const anecdotes = await getAllAnecdotes(DB);
  return json({ anecdotes });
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

  const { titre, categorie, dateContexte, description } = body;
  if (!titre || !description || (categorie !== 'exploit' && categorie !== 'galere')) {
    return json({ error: 'Titre, description et catégorie (exploit/galere) sont obligatoires.' }, 400);
  }

  await DB.prepare(
    `INSERT INTO romain_anecdotes (titre, categorie, date_contexte, description) VALUES (?1, ?2, ?3, ?4)`,
  )
    .bind(titre, categorie, dateContexte ?? '', description)
    .run();

  return json({ ok: true }, 201);
};
