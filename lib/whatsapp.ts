const fallbackNumber = "5511994846533";

export function waLink(context: string): string {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? fallbackNumber;
  return `https://wa.me/${number}?text=${encodeURIComponent(context)}`;
}
