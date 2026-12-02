import { ReactNode } from "react";
import PodiumPlayer from "@/interfaces/podiumPlayer.interface";

export default function PodiumPlace(player: PodiumPlayer): ReactNode {
  let style: string = "bg-zinc-800";

  if (player.rank === 1) style = "bg-amber-300 text-black";
  else if (player.rank === 2) style = "bg-zinc-600";
  else if (player.rank === 3) style = "bg-taupe-700";

  return (
    <div className={`p-5 flex flex-row justify-between rounded ${style}`}>
      <span className={"justify-self-start font-bold"}>#{player.rank}</span>
      <span className={"text-center truncate"}>{player.name}</span>
      <span className={"font-bold"}>+{player.points} pts</span>
    </div>
  );
}
