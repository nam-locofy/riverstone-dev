/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        white: "#fff",
        "dataset-2": "#00bcd4",
        "dataset-3": "#8bc34a",
        "dataset-4": "#e67e22",
        "dataset-5": "#e74c3c",
        "neutral-800": "#3b3b3b",
        "neutral-black": "#000",
        charcoal: "#242424",
        "neutral-500": "#a6a6a6",
        "neutral-900": "#292929",
        "neutral-100": "#f5f5f5",
        "neutral-700": "#525252",
        white1: "#fff",
        "neutral-white": "#fff",
        "neutral-600": "#6e6e6e",
        "gray-gray-700": "#2d3748",
        "gray-gray-500": "#718096",
        "primary-neutral-white": "#fff",
        "primary-neutral-900": "#292929",
        "dark-grey": "#e5e5e5",
        "secondary-green-600": "#1f800b",
        "brand-white": "#fff",
        "violet-500": "#996df2",
      },
      borderRadius: {
        "border-radius": "8px",
      },
    },
    screens: {
      lg: {
        raw: "screen and (max-width: 1200px)",
      },
    },
  },
  corePlugins: {
    preflight: false,
  },
};
