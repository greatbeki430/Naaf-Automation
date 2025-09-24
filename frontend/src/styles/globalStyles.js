import { GlobalStyles } from "@mui/material";

const GlobalStyle = () => (
  <GlobalStyles
    styles={{
      "*": {
        boxSizing: "border-box",
        margin: 0,
        padding: 0,
      },
      html: {
        height: "100%",
        width: "100%",
        scrollBehavior: "smooth",
      },

      body: {
        height: "100%",
        width: "100%",
        fontFamily: '"Inter", "Roboto", sans-serif',
        backgroundColor: "#f5f7f9",
        lineHeight: 1.5,
      },
      "#root": {
        height: "100%",
        width: "100%",
      },

      // Add keyframe animations
      "@keyframes float": {
        "0%, 100%": {
          transform: "translateY(0px)",
        },
        "50%": {
          transform: "translateY(-10px)",
        },
      },

      "@keyframes glow": {
        "0%, 100%": {
          boxShadow: "0 0 20px rgba(102, 126, 234, 0.3)",
        },
        "50%": {
          boxShadow: "0 0 30px rgba(102, 126, 234, 0.6)",
        },
      },

      "::-webkit-scrollbar": {
        width: "8px",
      },
      "::-webkit-scrollbar-track": {
        background: "#f1f1f1",
        borderRadius: "4px",
      },
      "::-webkit-scrollbar-thumb": {
        background: "#c1c1c1",
        borderRadius: "4px",
      },
      "::-webkit-scrollbar-thumb:hover": {
        background: "#a8a8a8",
      },

      ".main-content-with-header": {
        marginTop: "64px",
        minHeight: "calc(100vh - 64px)",
      },
      // Animation classes
      ".float-animation": {
        animation: "float 3s ease-in-out infinite",
      },

      ".glow-animation": {
        animation: "glow 2s ease-in-out infinite",
      },
    }}
  />
);

export default GlobalStyle;
