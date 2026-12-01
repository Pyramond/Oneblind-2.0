"use client";

import { ReactNode } from "react";
import Title from "@/components/Title/Title";
import { useTournaments } from "@/contexts/TournamentsContext";
import {
  Tournament,
  TournamentParticipation,
} from "@/interfaces/tournament.interface";
import { useParams } from "next/navigation";
import SummaryInformations from "@/app/[locale]/tournaments/[id]/summary/components/SummaryInformations";

export default function SummaryPage(): ReactNode {
  const params = useParams();
  const id = params.id as string;

  const { getTournamentById } = useTournaments();

  const tournament: {
    tournament: Tournament | undefined;
    participations: TournamentParticipation[] | undefined;
  } = getTournamentById(id);

  return (
    <>
      <div className="mb-13">
        <Title level={"h2"}> {tournament?.tournament?.name ?? "Error"} </Title>
      </div>
      {tournament.tournament && (
        <SummaryInformations tournament={tournament.tournament} />
      )}
    </>
  );
}
