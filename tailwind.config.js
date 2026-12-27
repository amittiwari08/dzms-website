/** @type {import('tailwindcss').Config} */
export default {
  content: ["./*.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#0B2239", deep: "#071A2C" }, // from the DZ logo tile
        amber: { DEFAULT: "#A94F08", hover: "#8A3F05", light: "#F0A04B" }, // from the DZ lettering
        ink: "#16222D",
        slate: "#4A5966",
        mist: "#EFF3F6",
        rule: "#C9D3DB"
      },
      fontFamily: {
        head: ['"Source Serif 4 Variable"', "Georgia", "serif"],
        body: ['"Public Sans Variable"', "Segoe UI", "Arial", "sans-serif"]
      }
    }
  },
  plugins: []
};
