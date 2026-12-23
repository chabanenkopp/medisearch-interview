export const QUESTIONS = [
  {
    id: "bP1js2g2jUHyhrBZgGtKpk",
    query: "Is coffee beneficial or harmful for health?",
  },
  {
    id: "sNqUY46BqFs6GJxShpCjCR",
    query: "How does stress affect the immune system?",
  },
];

/** Build local links from the same IDs and titles used by the share page. */
export const QUESTION_LINKS = QUESTIONS.map(({ id, query }) => ({
  query,
  href: `/share/${id}`,
}));
