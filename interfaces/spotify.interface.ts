export const spotifyStyles = ["default"] as const;

export type SpotifyStyle = (typeof spotifyStyles)[number];

export type SpotifySettings = {
  visible: boolean;
  style: SpotifyStyle;
};

export const defaultSpotifySettings: SpotifySettings = {
  visible: false,
  style: "default",
};
