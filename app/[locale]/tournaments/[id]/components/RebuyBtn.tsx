import { ReactNode } from "react";
import { useI18n } from "@/locales/client";
import { useTournamentRunner } from "@/contexts/TournamentRunnerContext";
import ToolBarBtn from "@/app/[locale]/tournaments/[id]/components/ToolBarBtn";
import { ReloadIcon } from "@radix-ui/react-icons";

export default function RebuyBtn(): ReactNode {
  const t = useI18n();
  const { addRebuy, rebuyCount, tournament } = useTournamentRunner();

  return (
    <ToolBarBtn
      size={"large"}
      title={t("tournaments.runner.rebuy")}
      info={`x ${rebuyCount}`}
      description={`+ ${tournament.startingStack} ${t("common.poker.chips")}`}
      icon={<ReloadIcon />}
      onClick={addRebuy}
    />
  );
}
