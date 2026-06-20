import { MessageCircle } from "lucide-react";

export function WhatsAppFab({ message = "Hello Rhinotec, I'd like to discuss a project." }: { message?: string }) {
  const href = `https://wa.me/260966307627?text=${encodeURIComponent(message)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[oklch(0.65_0.18_150)] px-4 py-3 text-white shadow-glow ring-4 ring-[oklch(0.65_0.18_150)]/20 transition hover:scale-105"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden text-xs font-semibold sm:inline">WhatsApp</span>
    </a>
  );
}
