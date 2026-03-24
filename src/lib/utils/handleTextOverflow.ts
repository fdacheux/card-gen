export default function handleTextOverflow(limitOfChars: number, text: string) {
  return text.length > limitOfChars+1 ? text.slice(0, limitOfChars ) + "..." : text;
}
