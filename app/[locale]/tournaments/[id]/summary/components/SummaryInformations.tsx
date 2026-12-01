import { ReactNode } from "react";
import { Badge, Card, DataList } from "@radix-ui/themes";
import { Tournament } from "@/interfaces/tournament.interface";
import { DateInterface } from "@/interfaces/date.interface";
import { useI18n } from "@/locales/client";
import { useBlinds } from "@/contexts/BlindsContext";
import { useTournaments } from "@/contexts/TournamentsContext";

function toDate(d: Date | DateInterface): Date {
  return d instanceof Date ? d : new Date(d.seconds * 1000);
}

const pad = (n: number): string => n.toString().padStart(2, "0");

function formatDuration(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
}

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

  const ending = tournament.endingInformation;
  const startedAt = ending ? toDate(ending.startedAt) : null;
  const endedAt = ending ? toDate(ending.endedAt) : null;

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

        {tournament.endingInformation && (
          <>
            <DataList.Item>
              <DataList.Label minWidth="88px">
                {t("common.poker.rebuy")}
              </DataList.Label>
              <DataList.Value>
                {tournament.endingInformation.rebuyCount}
              </DataList.Value>
            </DataList.Item>

            <DataList.Item>
              <DataList.Label minWidth="88px">
                {t("common.poker.addOn")}
              </DataList.Label>
              <DataList.Value>
                {tournament.endingInformation.addOnCount}
              </DataList.Value>
            </DataList.Item>

            <DataList.Item>
              <DataList.Label minWidth="88px">
                {t("common.time")}
              </DataList.Label>
              <DataList.Value>
                {startedAt && endedAt
                  ? `${formatDuration(endedAt.getTime() - startedAt.getTime())}`
                  : null}
              </DataList.Value>
            </DataList.Item>

            <DataList.Item>
              <DataList.Label minWidth="88px">
                {t("tournaments.runner.info.totalChips")}
              </DataList.Label>
              <DataList.Value>
                {tournament.startingStack *
                  (playerCount +
                    tournament.endingInformation?.rebuyCount +
                    tournament.endingInformation?.addOnCount)}
              </DataList.Value>
            </DataList.Item>
          </>
        )}
      </DataList.Root>
    </Card>
  );
}
