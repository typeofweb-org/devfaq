/** Tags of cached API responses. `/api/revalidate` expires them when the API reports a change. */
export const questionsListTag = "questions-list";
export const questionTag = (id: number) => `question-${id}`;
