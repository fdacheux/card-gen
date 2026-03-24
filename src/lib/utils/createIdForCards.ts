export function createIdForCards(idCreationSession: string, index: number): string {
  const randomPart = Math.random().toString(36).substring(2, 5);
  const datePart = Date.now().toString(36);

  return `${idCreationSession}${index}${randomPart}${datePart}`;
}
