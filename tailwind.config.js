/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#050510",
        indigo: "#6366f1",
        cyan: "#06b6d4",
        premium: "#8b5cf6",
      },
      boxShadow: {
        glow: "0 0 60px rgba(99, 102, 241, 0.18)",
        neon: "0 0 40px rgba(6, 182, 212, 0.24), 0 0 80px rgba(99, 102, 241, 0.12)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseNeon: "pulseNeon 2.5s ease-in-out infinite",
        scan: "scan 5s linear infinite",
        shimmer: "shimmer 4s ease-in-out infinite",
        spinReverse: "spinReverse 25s linear infinite",
        marqueeLeft: "marqueeLeft 22s linear infinite",
        marqueeRight: "marqueeRight 22s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        pulseNeon: {
          "0%, 100%": {
            boxShadow:
              "0 0 26px rgba(99, 102, 241, 0.88), 0 0 100px rgba(6, 182, 212, 0.42)",
          },
          "50%": {
            boxShadow:
              "0 0 40px rgba(6, 182, 212, 0.92), 0 0 120px rgba(99, 102, 241, 0.28)",
          },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-150% 0" },
          "100%": { backgroundPosition: "150% 0" },
        },
        marqueeLeft: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        marqueeRight: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(50%)" },
        },
        spinReverse: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(-360deg)" },
        },
      },
      backgroundImage: {
        aurora:
          "radial-gradient(circle at top left, rgba(99,102,241,0.18), transparent 25%), radial-gradient(circle at top right, rgba(6,182,212,0.12), transparent 24%), radial-gradient(circle at 40% 70%, rgba(139,92,246,0.16), transparent 26%)",
      },
      fontFamily: {
        space: ["Space Grotesk", "sans-serif"],
        inter: ["Inter", "sans-serif"],
        code: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
