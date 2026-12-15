export interface Membre {
  slug: string;
  prenom: string;
  nom: string;
  fonction: string;
  mandat: string;
  avatarSeed: string;
  photoUrl: string;
  bio: string;
  missions: string[];
  ordre: number;
}

export interface MembreRow {
  slug: string;
  prenom: string;
  nom: string;
  fonction: string;
  mandat: string;
  avatar_seed: string;
  photo_url: string;
  bio: string;
  missions: string;
  ordre: number;
}

// Avatars générés via DiceBear (https://www.dicebear.com) — utilisé en secours
// quand aucune vraie photo (`photoUrl`) n'a été renseignée pour le membre.
export const avatarUrl = (seed: string) =>
  seed.startsWith('http')
    ? seed
    : `https://api.dicebear.com/7.x/notionists/svg?seed=${encodeURIComponent(seed)}&backgroundColor=f8f5ee`;

export const memberPhotoUrl = (membre: Pick<Membre, 'photoUrl' | 'avatarSeed'>) =>
  membre.photoUrl?.trim() ? membre.photoUrl : avatarUrl(membre.avatarSeed);

export const rowToMembre = (row: MembreRow): Membre => ({
  slug: row.slug,
  prenom: row.prenom,
  nom: row.nom,
  fonction: row.fonction,
  mandat: row.mandat,
  avatarSeed: row.avatar_seed,
  photoUrl: row.photo_url ?? '',
  bio: row.bio,
  missions: JSON.parse(row.missions || '[]'),
  ordre: row.ordre,
});

export const getAllMembres = async (db: D1Database): Promise<Membre[]> => {
  const { results } = await db
    .prepare('SELECT * FROM membres ORDER BY ordre ASC, id ASC')
    .all<MembreRow>();
  return results.map(rowToMembre);
};

export const getMembreBySlug = async (db: D1Database, slug: string): Promise<Membre | null> => {
  const row = await db
    .prepare('SELECT * FROM membres WHERE slug = ?1')
    .bind(slug)
    .first<MembreRow>();
  return row ? rowToMembre(row) : null;
};

export const getAdjacentMembres = (membres: Membre[], slug: string) => {
  const index = membres.findIndex((m) => m.slug === slug);
  const previous = index > 0 ? membres[index - 1] : membres[membres.length - 1];
  const next = index < membres.length - 1 ? membres[index + 1] : membres[0];
  return { previous, next };
};
