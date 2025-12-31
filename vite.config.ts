import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages: o site será servido em https://<user>.github.io/jeiza-profile/
// Por isso o base precisa ser o nome do repositório.
export default defineConfig({
  base: "/jeiza-profile/",
  plugins: [react()],
});
