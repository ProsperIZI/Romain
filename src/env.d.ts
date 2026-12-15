/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

type Env = {
  DB: D1Database;
  PHOTOS: R2Bucket;
  ADMIN_PASSWORD: string;
};

type Runtime = import('@astrojs/cloudflare').Runtime<Env>;

declare namespace App {
  interface Locals extends Runtime {}
}
