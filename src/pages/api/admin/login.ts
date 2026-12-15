import type { APIRoute } from 'astro';
import { createSessionToken, buildSessionCookie, verifyPassword } from '../../../lib/adminAuth';

export const prerender = false;

export const POST: APIRoute = async ({ request, locals }) => {
  const { ADMIN_PASSWORD } = locals.runtime.env;

  const form = await request.formData();
  const password = String(form.get('password') ?? '');

  if (!verifyPassword(password, ADMIN_PASSWORD)) {
    return new Response(null, {
      status: 303,
      headers: { Location: '/admin/login?error=1' },
    });
  }

  const token = await createSessionToken(ADMIN_PASSWORD);
  return new Response(null, {
    status: 303,
    headers: {
      Location: '/admin',
      'Set-Cookie': buildSessionCookie(token),
    },
  });
};
