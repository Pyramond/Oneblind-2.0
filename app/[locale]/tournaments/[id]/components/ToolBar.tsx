"use client";

import EliminatePlayer from "@/app/[locale]/tournaments/[id]/components/EliminatePlayer";
import { useTournamentRunner } from "@/contexts/TournamentRunnerContext";
import RebuyBtn from "@/app/[locale]/tournaments/[id]/components/RebuyBtn";
import AddonBtn from "@/app/[locale]/tournaments/[id]/components/AddonBtn";
import DisplayBlindStructureBtn from "@/app/[locale]/tournaments/[id]/components/DisplayBlindStructureBtn";
import DisplayTableBtn from "@/app/[locale]/tournaments/[id]/components/DisplayTableBtn";

export default function ToolBar() {
  const { remaining, eliminatePlayer } = useTournamentRunner();

  return (
    <div className="grid grid-cols-6 gap-4 p-2">
      <div className="col-span-2">
        <EliminatePlayer
          participations={remaining}
          onEliminate={eliminatePlayer}
        />
      </div>
      <div className="col-span-2">
        <RebuyBtn />
      </div>
      <div className="col-span-2">
        <AddonBtn />
      </div>
      <div className="col-span-3">
        <DisplayBlindStructureBtn />
      </div>
      <div className="col-span-3">
        <DisplayTableBtn />
      </div>
    </div>
  );
}
