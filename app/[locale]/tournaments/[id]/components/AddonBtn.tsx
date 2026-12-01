import { ReactNode } from "react";
import { useI18n } from "@/locales/client";
import { useTournamentRunner } from "@/contexts/TournamentRunnerContext";
import ToolBarBtn from "@/app/[locale]/tournaments/[id]/components/ToolBarBtn";
import { PlusIcon } from "@radix-ui/react-icons";

export default function AddonBtn(): ReactNode {
  const t = useI18n();
  const { addAddon, addonCount, tournament } = useTournamentRunner();

  return (
    <ToolBarBtn
      size={"large"}
      title={t("tournaments.runner.addon")}
      info={`x ${addonCount}`}
      description={`+ ${tournament.startingStack} ${t("common.poker.chips")}`}
      icon={<PlusIcon />}
      onClick={addAddon}
    />
  );
}
