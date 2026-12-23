import type { Category, Comment, PublicUser, Topic } from "@/domain/blog";

export const demoAuthor: PublicUser = {
  id: "demo-arona",
  displayName: "Arona",
};

export const categories: Category[] = [
  { id: "cat-actualites", slug: "actualites-estm", name: "Actualités ESTM", color: "#1D4ED8" },
  { id: "cat-vie", slug: "vie-etudiante", name: "Vie étudiante", color: "#BE123C" },
  { id: "cat-tech", slug: "technologie", name: "Technologie", color: "#0F766E" },
  { id: "cat-management", slug: "management-entrepreneuriat", name: "Management & entrepreneuriat", color: "#7C3AED" },
  { id: "cat-projets", slug: "projets-etudiants", name: "Projets étudiants", color: "#B45309" },
  { id: "cat-carrieres", slug: "carrieres-stages", name: "Carrières & stages", color: "#0369A1" },
  { id: "cat-evenements", slug: "evenements", name: "Événements", color: "#C2410C" },
  { id: "cat-ressources", slug: "ressources-conseils", name: "Ressources & conseils", color: "#4D7C0F" },
];
const categoryBySlug = (slug: string) => {
  const category = categories.find((item) => item.slug === slug);
  if (!category) throw new Error(`Categorie de demonstration absente : ${slug}`);
  return category;
};

export const demoTopics: Topic[] = [
  {
    id: "topic-1",
    slug: "forum-estm-mode-emploi",
    title: "Le forum ESTM : mode d'emploi",
    excerpt: "Quelques repères pour publier une question utile et répondre avec précision.",
    body: "Ce forum de démonstration permet de partager une question, une ressource ou un retour d'expérience. Les données affichées ici sont entièrement fictives.",
    author: demoAuthor,
    category: categoryBySlug("actualites-estm"),
    publishedAt: "2026-11-18T09:00:00Z",
    commentCount: 0,
  },
  {
    id: "topic-2",
    slug: "preparer-demonstration-projet",
    title: "Préparer la démonstration d'un projet étudiant",
    excerpt: "Une liste courte pour présenter le besoin, le parcours et les preuves.",
    body: "Commencez par le problème traité, montrez ensuite un parcours complet, puis terminez par les tests réellement exécutés et les limites connues.",
    author: demoAuthor,
    category: categoryBySlug("projets-etudiants"),
    publishedAt: "2026-11-20T14:30:00Z",
    commentCount: 1,
  },
  {
    id: "topic-3",
    slug: "ressources-react-accessibles",
    title: "Trois repères pour une interface React accessible",
    excerpt: "Structure sémantique, navigation clavier et états explicites.",
    body: "Utilisez les éléments HTML pour leur sens, vérifiez le parcours sans souris et rendez visibles les états de chargement, de succès et d'erreur.",
    author: demoAuthor,
    category: categoryBySlug("technologie"),
    publishedAt: "2026-11-22T11:15:00Z",
    commentCount: 0,
  },
  {
    id: "topic-4",
    slug: "questions-avant-entretien-stage",
    title: "Questions à préparer avant un entretien de stage",
    excerpt: "Clarifier la mission, l'encadrement et les critères de réussite.",
    body: "Préparez des questions sur les objectifs de la mission, les outils utilisés, le suivi prévu et la manière dont votre travail sera évalué.",
    author: demoAuthor,
    category: categoryBySlug("carrieres-stages"),
    publishedAt: "2026-11-24T08:45:00Z",
    commentCount: 0,
  },
];

export const demoComments: Comment[] = [
  {
    id: "comment-demo-1",
    topicId: "topic-2",
    author: demoAuthor,
    body: "Une répétition chronométrée aide aussi à garder une démonstration claire.",
    parentId: null,
    publishedAt: "2026-11-21T09:00:00Z",
  },
];
