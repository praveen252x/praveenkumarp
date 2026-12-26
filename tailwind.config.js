/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Sora'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
      colors: {
        ink: {
          950: "#05060a",
          900: "#0a0c13",
          800: "#12141d",
          700: "#1a1d29",
        },
        ember: {
          400: "#ffb454",
          500: "#ff8a3d",
          600: "#ff6a1f",
        },
        violet: {
          400: "#a293ff",
          500: "#8b7cf6",
          600: "#6d5bff",
        },
      },
      boxShadow: {
        glow: "0 0 60px -15px rgba(255,106,31,0.45)",
        "glow-violet": "0 0 60px -15px rgba(109,91,255,0.35)",
      },
      backgroundImage: {
        "ember-gradient": "linear-gradient(135deg, #ff6a1f 0%, #ffb454 100%)",
        "radial-fade": "radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)",
      },
      animation: {
        blink: "blink 1s steps(1) infinite",
        "float-slow": "float 6s ease-in-out infinite",
        "float-slower": "float 9s ease-in-out infinite",
        "spin-slow": "spin 14s linear infinite",
      },
      keyframes: {
        blink: { "50%": { opacity: 0 } },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
    },
  },
  plugins: [],
};
