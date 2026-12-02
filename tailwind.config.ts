import type { Config } from "tailwindcss";

/**
 * Mapeia os tokens de src/app/globals.css para classes do Tailwind.
 * Para mudar uma cor ou fonte, edite o token no globals.css, não aqui.
 */
const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--color-bg)",
        surface: {
          DEFAULT: "var(--color-surface)",
          alt: "var(--color-surface-alt)",
        },
        hover: "var(--color-hover)",
        fg: "var(--color-fg)",
        muted: "var(--color-muted)",
        subtle: "var(--color-subtle)",
        inverse: {
          DEFAULT: "var(--color-inverse)",
          muted: "var(--color-inverse-muted)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          hover: "var(--color-accent-hover)",
          soft: "var(--color-accent-soft)",
        },
        line: {
          DEFAULT: "var(--color-line)",
          soft: "var(--color-line-soft)",
        },
        notice: {
          bg: "var(--color-notice-bg)",
          border: "var(--color-notice-border)",
          fg: "var(--color-notice-fg)",
        },
      },
      fontFamily: {
        sans: "var(--font-sans)",
        mono: "var(--font-mono)",
      },
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-body": "var(--color-prose-body)",
            "--tw-prose-headings": "var(--color-prose-headings)",
            "--tw-prose-links": "var(--color-prose-links)",
            "--tw-prose-bold": "var(--color-prose-bold)",
            "--tw-prose-counters": "var(--color-prose-counters)",
            "--tw-prose-bullets": "var(--color-prose-bullets)",
            "--tw-prose-hr": "var(--color-prose-hr)",
            "--tw-prose-quote-borders": "var(--color-prose-quote-borders)",
            "--tw-prose-captions": "var(--color-prose-captions)",
            "--tw-prose-code": "var(--color-prose-code)",
          },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
export default config;
