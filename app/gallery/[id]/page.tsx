import type { Metadata } from "next";
import { GalleryPageClient } from "@/components/miniature/GalleryPageClient";
import { IslamicPatternBackground } from "@/components/miniature/IslamicPatternBackground";

export const metadata: Metadata = {
  title: "Gallery",
};

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <IslamicPatternBackground className="min-h-screen">
      <GalleryPageClient id={id} />
    </IslamicPatternBackground>
  );
}
