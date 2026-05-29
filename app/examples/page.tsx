import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ExampleGallery } from "@/components/miniature/ExampleGallery";
import { IslamicPatternBackground } from "@/components/miniature/IslamicPatternBackground";
import { buttonClassName } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Examples",
};

export default function ExamplesPage() {
  return (
    <IslamicPatternBackground className="min-h-screen">
      <main className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-9 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="font-serif text-5xl font-semibold text-gold-50 sm:text-6xl">Demo exhibitions</h1>
            <p className="mt-4 max-w-3xl text-base leading-8 text-cream-200/76">
              Three sample projects show how MiniatureAI handles love, death, and homeland through story, scene direction,
              palette, prompt engineering, and gallery metadata.
            </p>
          </div>
          <Link href="/create" className={buttonClassName({ variant: "primary", size: "lg" })}>
            Create your own
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <ExampleGallery />
      </main>
    </IslamicPatternBackground>
  );
}
