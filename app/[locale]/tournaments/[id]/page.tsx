"use client";

import { ReactNode, useEffect, useState } from "react";
import { notFound, useParams, useRouter } from "next/navigation";
import { useTournaments } from "@/contexts/TournamentsContext";
import {
  Tournament,
  TournamentParticipation,
} from "@/interfaces/tournament.interface";
import { useBlinds } from "@/contexts/BlindsContext";
import { useUsers } from "@/contexts/UsersContext";
import { Button, Card, Flex, Heading, Text } from "@radix-ui/themes";
import { useI18n } from "@/locales/client";
import Link from "next/link";
import TournamentRunner from "@/app/[locale]/tournaments/[id]/components/TournamentRunner";

export default function TournamentDashboardPage(): ReactNode {
  const params = useParams();
  const id = params.id as string;

  const router = useRouter();

  const {
    getTournamentById,
    removeParticipation,
    loading: tournamentsLoading,
  } = useTournaments();
  const { getBlindStructureById, loading: blindsLoading } = useBlinds();
  const { getUserById, loading: usersLoading } = useUsers();

  const loading = tournamentsLoading || blindsLoading || usersLoading;

  const t = useI18n();
  const [canStart, setCanStart] = useState<boolean>(true);

  const tournament: {
    tournament: Tournament | undefined;
    participations: TournamentParticipation[] | undefined;
  } = getTournamentById(id);

  const isFinished = tournament.tournament?.finished;

  // Verify if tournament is finished, if finished user is redirected to summary page
  useEffect(() => {
    if (isFinished) router.replace(`/tournaments/${id}/summary`);
  }, [isFinished, id, router]);

  useEffect(() => {
    if (loading) return;

    // Verify if all players are created, if a player is deleted his participation will be deleted too
    tournament.participations?.forEach((participation) => {
      if (!getUserById(participation.playerId)) {
        removeParticipation(id, participation.playerId);
      }
    });

    // Verify if blind structure is not deleted
    if (!getBlindStructureById(tournament.tournament?.blindStructureId)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCanStart(false);
    }
  }, [
    getBlindStructureById,
    getUserById,
    id,
    loading,
    removeParticipation,
    tournament.participations,
    tournament.tournament?.blindStructureId,
  ]);

  if (loading || isFinished) return null;

  if (!tournament.tournament) notFound();

  if (!canStart)
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Card size="4" className="w-full max-w-sm">
          <Flex direction="column" align="center" gap="4">
            <Heading size="6" color="red">
              {t("tournaments.dashboard.cannotStart.title")}
            </Heading>
            <Text color="gray" align="center">
              {t("tournaments.dashboard.cannotStart.description")}
            </Text>

            <Link href={"/tournaments"}>
              <Button size={"3"}>
                {t("tournaments.dashboard.cannotStart.btn")}
              </Button>
            </Link>
          </Flex>
        </Card>
      </div>
    );

  const blindStructure = getBlindStructureById(
    tournament.tournament?.blindStructureId,
  );

  if (!blindStructure) return null;

  return (
    <TournamentRunner
      tournament={tournament.tournament!}
      participations={tournament.participations!}
      blindStructure={blindStructure}
    />
  );
}
