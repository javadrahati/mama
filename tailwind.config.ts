import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FFF8EF",
        ivory: "#FFFDF8",
        blush: "#F8D7DC",
        petal: "#FDECEF",
        peach: "#F8D8C7",
        lavender: "#E8E2FF",
        mint: "#E4F5EC",
        beige: "#EFE1D1",
        cocoa: "#5A4A46",
        berry: "#B87983",
        sage: "#749181"
      },
      fontFamily: {
        sans: [
          "Vazirmatn",
          "IRANSans",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif"
        ]
      },
      boxShadow: {
        bloom: "0 28px 90px rgba(184, 121, 131, 0.16)",
        soft: "0 18px 55px rgba(90, 74, 70, 0.09)"
      },
      backgroundImage: {
        "pastel-radial":
          "radial-gradient(circle at 16% 8%, rgba(248, 215, 220, .62), transparent 30%), radial-gradient(circle at 88% 14%, rgba(232, 226, 255, .58), transparent 28%), radial-gradient(circle at 78% 84%, rgba(228, 245, 236, .68), transparent 30%), linear-gradient(135deg, #FFF8EF 0%, #FFFDF8 48%, #FDECEF 100%)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "fade-up": "fadeUp .8s ease-out both"
      }
    }
  },
  plugins: []
};

export default config;
