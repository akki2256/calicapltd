"use client";

import { CanvasPillarView } from "@/components/canvas/canvas-pillar-view";
import { type PillarId } from "@/lib/brand-architecture";

type Props = {
  pillarId: PillarId;
  /** Denser chrome for constrained surfaces (circuit detail panel) */
  embedded?: boolean;
};

/** Pillar body for the outcomes circuit detail panel */
export function PillarEmbeddedView({
  pillarId,
  embedded = true,
}: Props) {
  return <CanvasPillarView pillarId={pillarId} embedded={embedded} />;
}
