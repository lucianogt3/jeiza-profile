/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        glow: "0 0 0 1px rgba(148,163,184,0.14), 0 30px 70px rgba(0,0,0,0.55)",
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(800px circle at var(--x,50%) var(--y,20%), rgba(56,189,248,0.18), transparent 55%)",
      },
    },
  },
  plugins: [],
};
