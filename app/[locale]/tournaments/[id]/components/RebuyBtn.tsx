import { ReactNode, useState } from "react";
import { useI18n } from "@/locales/client";
import { useTournamentRunner } from "@/contexts/TournamentRunnerContext";
import ToolBarBtn from "@/app/[locale]/tournaments/[id]/components/ToolBarBtn";
import { ReloadIcon } from "@radix-ui/react-icons";

export default function RebuyBtn(): ReactNode {
  const t = useI18n();
  const { addRebuy, tournament } = useTournamentRunner();
  const [rebuyCounter, setRebuyCounter] = useState<number>(0);

  return (
    <ToolBarBtn
      size={"large"}
      title={t("tournaments.runner.rebuy")}
      info={`x ${rebuyCounter >= 1 ? rebuyCounter : "0"}`}
      description={`+ ${tournament.startingStack} ${t("common.poker.chips")}`}
      icon={<ReloadIcon />}
      onClick={() => {
        addRebuy();
        setRebuyCounter(rebuyCounter + 1);
      }}
    />
  );
}
