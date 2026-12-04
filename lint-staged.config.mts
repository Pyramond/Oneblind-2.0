import type { Configuration } from "lint-staged";

const config: Configuration = {
  "*.{js,jsx,ts,tsx,mjs,mts,cjs,cts}": [
    "eslint --fix --cache --max-warnings=0",
    "prettier --write --cache",
  ],

  "*.{json,css,scss,md,html,yml,yaml}": "prettier --write --cache",
};

export default config;
