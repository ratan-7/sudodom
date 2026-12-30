import { defineConfig } from "wxt";

export default defineConfig({
  modules: ["@wxt-dev/module-react"],

  manifest: {
    name: "SudoDOM",
    description:
      "An open-source browser extension to customize your web experience.",
    version: "0.0.1",
  },
});
