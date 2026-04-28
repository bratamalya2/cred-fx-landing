export const brandConfig = {
  brandName: "Cred-FX",
  legalName: "Cred-FX United Marketplace",
  tagline: "One World. One Market.",

  // Theme colors
  colors: {
    primary: {
      light: "#4d7246ff",
      dark: "#ffae00ff",
    },
    heroText: {
      light: "#4d7246ff",
      dark: "#ffae00ff",
    },
    background: {
      light: "#ffffff",
      dark: "#040404",
    },
    text: {
      light: "#4d7246ff",
      dark: "#ffae00ff",
    },
  },

  // Asset paths
  assets: {
    logoLight: "/images/app-logo.png",
    logoDark: "/images/app-logo.png",
    favicon: "/images/favicon.ico",
  },

  // Socials / Links
  links: {
    login: "#",
    register: "#",
  },

  // Risk Warning text
  riskWarning: "Risk Warning: Trading Forex and Leveraged Financial Instruments involves significant risk and can result in the loss of your invested capital. You should not invest more than you can afford to lose and should ensure that you fully understand the risks involved. Before trading, please take into consideration your level of experience, investment objectives and seek independent financial advice if necessary. It is the responsibility of the Client to ascertain whether he/she is permitted to use the services of Cred-FX based on the legal requirements in his/her country of residence.",
};

export type BrandConfig = typeof brandConfig;
