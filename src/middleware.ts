import { defineMiddleware } from 'astro:middleware';

// Un seul domaine canonique pour tout le site : odgg.org. Toute autre
// origine (romain.prosper-lamand.workers.dev, un futur romain.pages.dev,
// etc.) redirige en 301 vers l'équivalent sur odgg.org, pour éviter que
// Google (ou qui que ce soit) n'indexe du contenu en double.
const CANONICAL_HOST = 'odgg.org';

export const onRequest = defineMiddleware((context, next) => {
  const { hostname, pathname, search } = context.url;

  const isLocal = hostname === 'localhost' || hostname === '127.0.0.1';
  const isCanonical = hostname === CANONICAL_HOST;

  if (!isLocal && !isCanonical) {
    const target = `https://${CANONICAL_HOST}${pathname}${search}`;
    return Response.redirect(target, 301);
  }

  return next();
});
