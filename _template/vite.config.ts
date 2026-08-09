import { defineConfig } from "vite";

// BASE_PATH is set by the deploy workflow so this builds correctly under
// https://<user>.github.io/experimental-work/<experiment-name>/
// Locally it just defaults to "/".
export default defineConfig({
  base: process.env.BASE_PATH ?? "/",
});
