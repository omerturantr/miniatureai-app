"use client";

import { useState } from "react";
import { Check, Copy, Download, FileJson, ScrollText } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { MiniatureProject } from "@/types/miniature";
import {
  collectPrompts,
  copyText,
  downloadProjectJson,
  downloadProjectMarkdown,
  formatProjectMarkdown,
} from "@/lib/utils/export";

type ExportAction = "story" | "prompts" | "json" | "markdown";

export function ExportPanel({ project }: { project: MiniatureProject }) {
  const [done, setDone] = useState<ExportAction | null>(null);

  async function mark(action: ExportAction, callback: () => Promise<void> | void) {
    await callback();
    setDone(action);
    window.setTimeout(() => setDone(null), 1400);
  }

  const icon = (action: ExportAction, fallback: React.ReactNode) => (done === action ? <Check className="h-4 w-4" /> : fallback);

  return (
    <div className="rounded-lg border border-gold-400/20 bg-ink-950/68 p-4">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-serif text-2xl text-gold-100">Export</h2>
          <p className="text-sm text-cream-300/70">Preserve the story, prompts, and structured JSON.</p>
        </div>
      </div>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        <Button variant="outline" onClick={() => mark("story", () => copyText(project.story))}>
          {icon("story", <Copy className="h-4 w-4" aria-hidden="true" />)}
          Copy story
        </Button>
        <Button variant="outline" onClick={() => mark("prompts", () => copyText(collectPrompts(project)))}>
          {icon("prompts", <ScrollText className="h-4 w-4" aria-hidden="true" />)}
          Copy prompts
        </Button>
        <Button variant="outline" onClick={() => mark("json", () => downloadProjectJson(project))}>
          {icon("json", <FileJson className="h-4 w-4" aria-hidden="true" />)}
          Download JSON
        </Button>
        <Button variant="outline" onClick={() => mark("markdown", () => downloadProjectMarkdown(project))}>
          {icon("markdown", <Download className="h-4 w-4" aria-hidden="true" />)}
          Download Markdown
        </Button>
      </div>
      <details className="mt-4 rounded-md border border-gold-400/14 bg-ink-900/45">
        <summary className="cursor-pointer px-3 py-2 text-sm font-medium text-cream-100">Markdown preview</summary>
        <pre className="max-h-72 overflow-auto border-t border-gold-400/14 p-3 text-xs leading-6 text-cream-200/72">
          {formatProjectMarkdown(project)}
        </pre>
      </details>
    </div>
  );
}
