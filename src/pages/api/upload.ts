import type { APIRoute } from 'astro';
import { isAdminRequest } from '../../lib/adminAuth';

export const prerender = false;

const ALLOWED_TYPES: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
};
const MAX_SIZE = 8 * 1024 * 1024; // 8 Mo

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const POST: APIRoute = async ({ request, locals }) => {
  const { PHOTOS, ADMIN_PASSWORD } = locals.runtime.env;
  if (!(await isAdminRequest(request, ADMIN_PASSWORD))) {
    return json({ error: 'Non autorisé.' }, 401);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ error: 'Requête invalide.' }, 400);
  }

  const file = form.get('file');
  if (!(file instanceof File)) {
    return json({ error: 'Aucun fichier reçu.' }, 400);
  }

  const extension = ALLOWED_TYPES[file.type];
  if (!extension) {
    return json({ error: 'Format non supporté (JPEG, PNG, WebP ou GIF uniquement).' }, 400);
  }
  if (file.size > MAX_SIZE) {
    return json({ error: 'Image trop lourde (8 Mo maximum).' }, 400);
  }

  const key = `membres/${crypto.randomUUID()}.${extension}`;
  await PHOTOS.put(key, await file.arrayBuffer(), {
    httpMetadata: { contentType: file.type },
  });

  return json({ url: `/photos/${key}` }, 201);
};
