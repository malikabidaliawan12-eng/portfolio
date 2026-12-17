import type { ReactNode } from "react";
import BottomBar from "@/components/bottom-bar/BottomBar";
import Portrait from "@/components/portrait/Portrait";

/** Keeps the portrait in place on the right while the panels on the left scroll past. */
export default function PortraitStage({ children }: { children: ReactNode }) {
  return (
    <div className="stage">
      <div className="camo camo-stage" />
      <div className="wrap stage-grid">
        <div className="panels">{children}</div>
        <div className="stage-portrait">
          <Portrait />
        </div>
      </div>
      <BottomBar className="stage-bar" />
    </div>
  );
}
