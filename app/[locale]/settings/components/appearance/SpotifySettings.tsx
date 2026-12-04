"use client";

import { Select, Text } from "@radix-ui/themes";
import { useSettings } from "@/contexts/SettingsContext";
import Title from "@/components/Title/Title";
import { useI18n } from "@/locales/client";

export default function SpotifySettings() {
  const { spotify, setSpotify } = useSettings();
  const t = useI18n();

  function changeSpotifyVisibility(value: string): void {
    setSpotify({ ...spotify, visible: value === "true" });
  }

  return (
    <>
      <Title level={"h4"}>{t("settings.appearance.spotify.title")}</Title>

      <div className={"ml-3 flex flex-wrap gap-5 items-baseline"}>
        <Text>{t("settings.appearance.spotify.enableLabel")}</Text>
        <Select.Root
          defaultValue={String(spotify.visible)}
          onValueChange={(value) => changeSpotifyVisibility(value)}
        >
          <Select.Trigger />
          <Select.Content>
            <Select.Group>
              <Select.Item value={String(true)}>
                {t("settings.appearance.spotify.enabled")}
              </Select.Item>
              <Select.Item value={String(false)}>
                {t("settings.appearance.spotify.disabled")}
              </Select.Item>
            </Select.Group>
          </Select.Content>
        </Select.Root>
      </div>
    </>
  );
}
