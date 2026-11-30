import { ReactNode, useState } from "react";
import { useI18n } from "@/locales/client";
import { useTournamentRunner } from "@/contexts/TournamentRunnerContext";
import ToolBarBtn from "@/app/[locale]/tournaments/[id]/components/ToolBarBtn";
import { PlusIcon } from "@radix-ui/react-icons";

export default function AddonBtn(): ReactNode {
  const t = useI18n();
  const { addAddon, tournament } = useTournamentRunner();
  const [addOnCounter, setAddonCounter] = useState<number>(0);

  return (
    <ToolBarBtn
      size={"large"}
      title={t("tournaments.runner.addon")}
      info={`x ${addOnCounter >= 1 ? addOnCounter : "0"}`}
      description={`+ ${tournament.startingStack} ${t("common.poker.chips")}`}
      icon={<PlusIcon />}
      onClick={() => {
        addAddon();
        setAddonCounter(addOnCounter + 1);
      }}
    />
  );
}
