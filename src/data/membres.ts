export interface Membre {
  slug: string;
  prenom: string;
  nom: string;
  fonction: string;
  mandat: string;
  avatarSeed: string;
  bio: string;
  missions: string[];
}

// Avatars générés via DiceBear (https://www.dicebear.com) — à remplacer par
// de vraies photos de profil en production (voir champ `avatarSeed`).
export const avatarUrl = (seed: string) =>
  `https://api.dicebear.com/7.x/notionists/svg?seed=${encodeURIComponent(seed)}&backgroundColor=f8f5ee`;

export const membres: Membre[] = [
  {
    slug: 'camille-dubreuil',
    prenom: 'Camille',
    nom: 'Dubreuil',
    fonction: 'Présidente',
    mandat: '2025 — 2026',
    avatarSeed: 'Camille Dubreuil',
    bio: `Élue à la présidence à l'unanimité du comité, Camille porte la voix de l'association depuis trois ans au sein du bureau. Attachée à la mémoire de nos traditions autant qu'à leur renouvellement, elle a notamment initié le programme de mentorat entre anciens et nouveaux membres. Diplomate et rassembleuse, elle coordonne l'ensemble des pôles et représente le comité auprès des autorités académiques et des partenaires extérieurs.`,
    missions: [
      "Représenter le comité auprès des autorités académiques et des partenaires",
      "Coordonner les différents pôles (trésorerie, logistique, communication)",
      "Présider les assemblées générales et les réunions de bureau",
      "Garantir la continuité des traditions et des valeurs du comité",
    ],
  },
  {
    slug: 'antoine-mercier',
    prenom: 'Antoine',
    nom: 'Mercier',
    fonction: 'Vice-Président',
    mandat: '2025 — 2026',
    avatarSeed: 'Antoine Mercier',
    bio: `Bras droit de la présidence, Antoine veille au bon fonctionnement quotidien du comité. Ancien responsable logistique, il connaît chaque rouage de l'organisation et intervient en soutien de tous les pôles. Il est également l'interlocuteur privilégié des membres pour toute question relative à la vie associative.`,
    missions: [
      "Seconder la présidente et assurer l'intérim en son absence",
      "Superviser la coordination transversale entre les pôles",
      "Encadrer l'intégration des nouveaux membres",
      "Suivre l'avancement des projets annuels du comité",
    ],
  },
  {
    slug: 'lea-fontaine',
    prenom: 'Léa',
    nom: 'Fontaine',
    fonction: 'Trésorière',
    mandat: '2025 — 2026',
    avatarSeed: 'Lea Fontaine',
    bio: `Rigoureuse et méthodique, Léa gère les finances du comité avec une transparence totale envers les membres. Elle a mis en place un suivi budgétaire détaillé par événement, permettant au comité de pérenniser ses activités tout en maîtrisant ses coûts. Elle négocie également les partenariats avec les commerces locaux et les sponsors.`,
    missions: [
      "Tenir la comptabilité et présenter les bilans financiers",
      "Gérer les cotisations et les remboursements des membres",
      "Négocier les partenariats et sponsorings avec les commerces locaux",
      "Établir le budget prévisionnel annuel du comité",
    ],
  },
  {
    slug: 'hugo-lambert',
    prenom: 'Hugo',
    nom: 'Lambert',
    fonction: 'Secrétaire',
    mandat: '2025 — 2026',
    avatarSeed: 'Hugo Lambert',
    bio: `Mémoire vivante du comité, Hugo consigne chaque décision prise en réunion et veille à ce que les archives de l'association soient préservées pour les générations futures. Passionné par l'histoire de notre folklore estudiantin, il a entrepris de numériser les comptes-rendus des vingt dernières années.`,
    missions: [
      "Rédiger les comptes-rendus des réunions et assemblées générales",
      "Gérer les archives administratives et historiques du comité",
      "Assurer le suivi de la correspondance officielle",
      "Maintenir à jour le registre des membres",
    ],
  },
  {
    slug: 'sofia-moreau',
    prenom: 'Sofia',
    nom: 'Moreau',
    fonction: 'Responsable Logistique',
    mandat: '2025 — 2026',
    avatarSeed: 'Sofia Moreau',
    bio: `Sofia orchestre dans l'ombre chaque événement du comité, de la réservation des salles au rangement final. Son sens de l'organisation et son calme à toute épreuve en font la pièce maîtresse de nos plus grandes soirées et de nos traditionnelles cérémonies de baptême. Elle encadre une équipe de bénévoles fidèles à chaque édition.`,
    missions: [
      "Organiser la logistique matérielle des événements et cérémonies",
      "Coordonner les relations avec les prestataires et les lieux",
      "Encadrer l'équipe de bénévoles lors des grands événements",
      "Veiller à la sécurité et au bon déroulement des activités",
    ],
  },
  {
    slug: 'noa-petit',
    prenom: 'Noa',
    nom: 'Petit',
    fonction: 'Responsable Communication',
    mandat: '2025 — 2026',
    avatarSeed: 'Noa Petit',
    bio: `Noa donne une voix moderne aux traditions du comité. Entre gestion des réseaux sociaux, création visuelle et rédaction de la newsletter, iel veille à ce que chaque membre et chaque futur promu reste informé de la vie de l'association. Noa a lancé cette année la refonte complète de l'identité visuelle du comité.`,
    missions: [
      "Animer les réseaux sociaux et le site internet du comité",
      "Concevoir les supports visuels des événements",
      "Rédiger la newsletter et les communications officielles",
      "Valoriser l'image du comité auprès des étudiants et partenaires",
    ],
  },
];

export const getMembreBySlug = (slug: string) =>
  membres.find((m) => m.slug === slug);

export const getAdjacentMembres = (slug: string) => {
  const index = membres.findIndex((m) => m.slug === slug);
  const previous = index > 0 ? membres[index - 1] : membres[membres.length - 1];
  const next = index < membres.length - 1 ? membres[index + 1] : membres[0];
  return { previous, next };
};
