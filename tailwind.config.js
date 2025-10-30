const { fontFamily } = require("tailwindcss/defaultTheme");

module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1a365d",
        accent: "#f9b233",
        ink: "#0b1d38",
        "muted-blue": "#274472",
        "light-gray": "#f1f4f8"
      },
      fontFamily: {
        sans: ["\"Poppins\"", ...fontFamily.sans],
        display: ["\"Montserrat\"", ...fontFamily.sans]
      },
      boxShadow: {
        soft: "0 20px 45px -20px rgba(15, 40, 77, 0.45)"
      },
      backgroundImage: {
        "gradient-overlay":
          "linear-gradient(180deg, rgba(10, 23, 46, 0.15) 0%, rgba(10, 23, 46, 0.75) 100%)"
      }
    }
  },
  plugins: []
};
