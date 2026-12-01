import { ReactNode } from "react";

export default function PodiumPlace({
  name,
  rank,
}: {
  name: string;
  rank: number;
}): ReactNode {
  let style: string = "bg-zinc-800";

  if (rank === 1) style = "bg-amber-300 text-black";
  else if (rank === 2) style = "bg-zinc-600";
  else if (rank === 3) style = "bg-taupe-700";

  return (
    <div
      className={`p-5 grid grid-cols-[1fr_minmax(0,auto)_1fr] items-center gap-2 rounded ${style}`}
    >
      <span className={"justify-self-start font-bold"}>#{rank}</span>
      <span className={"text-center truncate"}>{name}</span>
      <span aria-hidden />
    </div>
  );
}
