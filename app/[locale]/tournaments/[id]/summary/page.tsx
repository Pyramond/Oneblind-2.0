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
import GoBackBtn from "@/components/GoBackBtn";
import { notFound } from "next/navigation";

export default function SummaryPage(): ReactNode {
  const params = useParams();
  const id = params.id as string;

  const { getTournamentById } = useTournaments();

  const tournament: {
    tournament: Tournament | undefined;
    participations: TournamentParticipation[] | undefined;
  } = getTournamentById(id);

  if (!tournament.tournament) notFound();

  return (
    <>
      <div className="flex flex-row items-center gap-2 mb-13">
        <GoBackBtn />
        <Title level={"h2"}> {tournament?.tournament?.name ?? ""} </Title>
      </div>
      <div>
        <Title level={"h3"}>Informations</Title>
        <SummaryInformations tournament={tournament.tournament} />
      </div>
    </>
  );
}
