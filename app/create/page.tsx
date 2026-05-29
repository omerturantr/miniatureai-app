import { Suspense } from "react";
import type { Metadata } from "next";
import { StoryInputForm } from "@/components/miniature/StoryInputForm";
import { IslamicPatternBackground } from "@/components/miniature/IslamicPatternBackground";

export const metadata: Metadata = {
  title: "Create",
};

export default function CreatePage() {
  return (
    <IslamicPatternBackground className="min-h-screen">
      <Suspense fallback={<main className="mx-auto w-full max-w-7xl px-4 py-12 text-cream-200">Opening studio...</main>}>
        <StoryInputForm />
      </Suspense>
    </IslamicPatternBackground>
  );
}
