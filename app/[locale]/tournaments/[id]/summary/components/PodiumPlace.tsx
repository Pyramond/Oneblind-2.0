import { ReactNode } from "react";

export default function PodiumPlace({
  name,
  rank,
  points,
}: {
  name: string;
  rank: number;
  points: number;
}): ReactNode {
  let style: string = "bg-zinc-800";

  if (rank === 1) style = "bg-amber-300 text-black";
  else if (rank === 2) style = "bg-zinc-600";
  else if (rank === 3) style = "bg-taupe-700";

  return (
    <div className={`p-5 flex flex-row justify-between rounded ${style}`}>
      <span className={"justify-self-start font-bold"}>#{rank}</span>
      <span className={"text-center truncate"}>{name}</span>
      <span className={"font-bold"}>+{points} pts</span>
    </div>
  );
}
