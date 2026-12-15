export interface Anecdote {
  id: number;
  titre: string;
  categorie: 'exploit' | 'galere';
  dateContexte: string;
  description: string;
  createdAt: string;
}

export interface AnecdoteRow {
  id: number;
  titre: string;
  categorie: string;
  date_contexte: string;
  description: string;
  created_at: string;
}

export const rowToAnecdote = (row: AnecdoteRow): Anecdote => ({
  id: row.id,
  titre: row.titre,
  categorie: row.categorie === 'galere' ? 'galere' : 'exploit',
  dateContexte: row.date_contexte,
  description: row.description,
  createdAt: row.created_at,
});

export const getAllAnecdotes = async (db: D1Database): Promise<Anecdote[]> => {
  const { results } = await db
    .prepare('SELECT * FROM romain_anecdotes ORDER BY created_at DESC, id DESC')
    .all<AnecdoteRow>();
  return results.map(rowToAnecdote);
};
