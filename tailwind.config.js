/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        viktwa: {
          navy: "#1D7A4C",
          "navy-dark": "#176341",
          royal: "#258255",
          "royal-light": "#339361",
          red: "#F5B400",
          "red-dark": "#D99A00",
          gray: "#F5F6F8",
          surface: "#F8F9FB",
          dark: "#151B2B",
          muted: "#5B6479",
          border: "#E2E6EE",
        },
      },
      fontFamily: {
        sans: ["Poppins", "var(--font-sans)", "sans-serif"],
        serif: ["Poppins", "var(--font-serif)", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 1px 3px 0 rgba(29, 122, 76, 0.04), 0 1px 2px -1px rgba(29, 122, 76, 0.04)",
        card: "0 4px 12px 0 rgba(29, 122, 76, 0.06)",
        dropdown: "0 10px 25px -5px rgba(29, 122, 76, 0.1), 0 8px 10px -6px rgba(29, 122, 76, 0.1)",
      },
    },
  },
  plugins: [],
};
