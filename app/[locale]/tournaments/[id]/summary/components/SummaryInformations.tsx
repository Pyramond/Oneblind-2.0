import { ReactNode } from "react";
import { Badge, Card, DataList } from "@radix-ui/themes";
import { Tournament } from "@/interfaces/tournament.interface";
import { useI18n } from "@/locales/client";
import { useBlinds } from "@/contexts/BlindsContext";
import { useTournaments } from "@/contexts/TournamentsContext";

export default function SummaryInformations({
  tournament,
}: {
  tournament: Tournament;
}): ReactNode {
  const t = useI18n();
  const { blindStructures } = useBlinds();
  const { participations } = useTournaments();

  const blindStructure = blindStructures.find(
    (b) => b.id === tournament.blindStructureId,
  );

  const playerCount = participations.filter(
    (p) => p.tournamentId === tournament.id,
  ).length;

  const date = tournament.date
    ? new Date(tournament.date.seconds * 1000).toLocaleDateString()
    : null;

  return (
    <Card className={"w-1/3"}>
      <DataList.Root>
        <DataList.Item>
          <DataList.Label minWidth="88px">Date</DataList.Label>
          <DataList.Value>{date}</DataList.Value>
        </DataList.Item>
        <DataList.Item align="center">
          <DataList.Label minWidth="88px">Status</DataList.Label>
          <DataList.Value>
            {tournament.countPoints ? (
              <Badge color="blue">
                {t("tournaments.card.countPoints.yes")}
              </Badge>
            ) : (
              <Badge color="orange">
                {t("tournaments.card.countPoints.no")}
              </Badge>
            )}
          </DataList.Value>
        </DataList.Item>
        <DataList.Item>
          <DataList.Label minWidth="88px">
            {t("common.poker.blind")}
          </DataList.Label>
          <DataList.Value>
            {blindStructure && blindStructure.name}
          </DataList.Value>
        </DataList.Item>
        <DataList.Item>
          <DataList.Label minWidth="88px">
            {t("tournaments.card.playerCount")}
          </DataList.Label>
          <DataList.Value>{playerCount}</DataList.Value>
        </DataList.Item>
        <DataList.Item>
          <DataList.Label minWidth="88px">
            {t("tournaments.card.startingStack")}
          </DataList.Label>
          <DataList.Value>{tournament.startingStack}</DataList.Value>
        </DataList.Item>
      </DataList.Root>
    </Card>
  );
}
