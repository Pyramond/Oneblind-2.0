import { ReactNode } from "react";
import { TournamentParticipation } from "@/interfaces/tournament.interface";
import PodiumPlace from "@/app/[locale]/tournaments/[id]/summary/components/PodiumPlace";
import { useUsers } from "@/contexts/UsersContext";

interface PodiumPlayer {
  name: string;
  rank: number;
  points: number;
}

export default function Podium({
  participations,
}: {
  participations: TournamentParticipation[] | undefined;
}): ReactNode {
  const { getUserById } = useUsers();

  if (!participations || participations.length === 0) return null;

  const players: PodiumPlayer[] = participations
    .map((p) => ({
      name: getUserById(p.playerId)?.name ?? "",
      rank: p.rank,
      points: p.points ?? 0,
    }))
    .sort((a, b) => a.rank - b.rank);

  const isComplete = players.every((p) => p.name !== "" && p.rank > 0);
  if (!isComplete) return null;

  const [first, second, third, ...others] = players;

  if (players.length <= 3) {
    return (
      <div className={"flex flex-col gap-4"}>
        <div>
          <PodiumPlace
            name={first.name}
            rank={first.rank}
            points={first.points}
          />
        </div>
        <div>
          {second && (
            <PodiumPlace
              name={second.name}
              rank={second.rank}
              points={second.points}
            />
          )}
        </div>
        <div>
          {third && (
            <PodiumPlace
              name={third.name}
              rank={third.rank}
              points={third.points}
            />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-3 items-start gap-4">
        <div className="mt-8">
          {second && (
            <PodiumPlace
              name={second.name}
              rank={second.rank}
              points={second.points}
            />
          )}
        </div>
        <div>
          <PodiumPlace
            name={first.name}
            rank={first.rank}
            points={first.points}
          />
        </div>
        <div className="mt-12">
          {third && (
            <PodiumPlace
              name={third.name}
              rank={third.rank}
              points={third.points}
            />
          )}
        </div>
      </div>

      {others.length > 0 && (
        <div className="flex flex-col gap-2">
          {others.map((p) => (
            <PodiumPlace
              key={`${p.rank}-${p.name}`}
              name={p.name}
              rank={p.rank}
              points={p.points}
            />
          ))}
        </div>
      )}
    </div>
  );
}
