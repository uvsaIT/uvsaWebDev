import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'bona-nova': ['var(--font-bona-nova)'],
        'bona-nova-sc': ['var(--font-bona-nova-sc)'],
      },
    },
  },
  plugins: [],
};
export default config;