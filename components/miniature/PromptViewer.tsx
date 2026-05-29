import { ChevronDown } from "lucide-react";

export function PromptViewer({
  title,
  prompt,
  defaultOpen = false,
}: {
  title: string;
  prompt: string;
  defaultOpen?: boolean;
}) {
  return (
    <details open={defaultOpen} className="group rounded-md border border-gold-400/18 bg-ink-950/48">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-3 py-2 text-sm font-medium text-cream-100">
        {title}
        <ChevronDown className="h-4 w-4 text-gold-100 transition group-open:rotate-180" aria-hidden="true" />
      </summary>
      <p className="border-t border-gold-400/14 px-3 py-3 text-xs leading-6 text-cream-200/76">{prompt}</p>
    </details>
  );
}
