"use client";

import dynamic from "next/dynamic";
import { GradientBlobs } from "@/components/ui/GradientBlobs";

const HeroSceneCanvas = dynamic(
  () =>
    import("@/components/three/HeroScene").then((mod) => mod.HeroScene),
  {
    ssr: false,
    loading: () => null,
  }
);

type HeroBackgroundProps = {
  active: boolean;
};

export function HeroBackground({ active }: HeroBackgroundProps) {
  if (!active) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <GradientBlobs />
      <HeroSceneCanvas active={active} />
    </div>
  );
}
