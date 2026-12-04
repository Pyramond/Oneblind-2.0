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
import Podium from "@/app/[locale]/tournaments/[id]/summary/components/Podium";

export default function SummaryPage(): ReactNode {
  const params = useParams();
  const id = params.id as string;

  const { getTournamentById, loading } = useTournaments();

  const tournament: {
    tournament: Tournament | undefined;
    participations: TournamentParticipation[] | undefined;
  } = getTournamentById(id);

  if (loading) return null;
  if (!tournament.tournament) notFound();

  return (
    <>
      <div className="flex flex-row items-center gap-2 mb-13">
        <GoBackBtn />
        <Title level={"h2"}> {tournament?.tournament?.name ?? ""} </Title>
      </div>
      <div>
        <div>
          <Title level={"h3"}>Informations</Title>
          <SummaryInformations tournament={tournament.tournament} />
        </div>
        <div className={"mt-5"}>
          <Title level={"h3"}>Joueurs</Title>
          <div className={"w-11/12 mx-auto mt-5"}>
            <Podium participations={tournament.participations} />
          </div>
        </div>
      </div>
    </>
  );
}
