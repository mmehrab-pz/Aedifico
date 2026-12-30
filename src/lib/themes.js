const baseThemes = {
  default: {
    id: "Default",
    name: "Default",
    preview: "#353535",

    light: {
      "--background": "oklch(1 0 0)",
      "--foreground": "oklch(0.145 0 0)",

      "--card": "oklch(1 0 0)",
      "--card-foreground": "oklch(0.145 0 0)",

      "--popover": "oklch(1 0 0)",
      "--popover-foreground": "oklch(0.145 0 0)",

      "--primary": "oklch(0.205 0 0)",
      "--primary-foreground": "oklch(0.985 0 0)",

      "--secondary": "oklch(0.97 0 0)",
      "--secondary-foreground": "oklch(0.205 0 0)",

      "--muted": "oklch(0.97 0 0)",
      "--muted-foreground": "oklch(0.556 0 0)",

      "--accent": "oklch(0.97 0 0)",
      "--accent-foreground": "oklch(0.205 0 0)",

      "--destructive": "oklch(0.577 0.245 27.325)",

      "--border": "oklch(0.922 0 0)",
      "--input": "oklch(0.922 0 0)",
      "--ring": "oklch(0.708 0 0)",

      "--chart-1": "oklch(0.87 0 0)",
      "--chart-2": "oklch(0.556 0 0)",
      "--chart-3": "oklch(0.439 0 0)",
      "--chart-4": "oklch(0.371 0 0)",
      "--chart-5": "oklch(0.269 0 0)",

      "--radius": "0.625rem",

      "--sidebar": "oklch(0.985 0 0)",
      "--sidebar-foreground": "oklch(0.145 0 0)",

      "--sidebar-primary": "oklch(0.205 0 0)",
      "--sidebar-primary-foreground": "oklch(0.985 0 0)",

      "--sidebar-accent": "oklch(0.97 0 0)",
      "--sidebar-accent-foreground": "oklch(0.205 0 0)",

      "--sidebar-border": "oklch(0.922 0 0)",
      "--sidebar-ring": "oklch(0.708 0 0)",
    },

    dark: {
      "--background": "oklch(0.145 0 0)",
      "--foreground": "oklch(0.985 0 0)",

      "--card": "oklch(0.205 0 0)",
      "--card-foreground": "oklch(0.985 0 0)",

      "--popover": "oklch(0.205 0 0)",
      "--popover-foreground": "oklch(0.985 0 0)",

      "--primary": "oklch(0.922 0 0)",
      "--primary-foreground": "oklch(0.205 0 0)",

      "--secondary": "oklch(0.269 0 0)",
      "--secondary-foreground": "oklch(0.985 0 0)",

      "--muted": "oklch(0.21 0.01 0)",
      "--muted-foreground": "oklch(0.708 0 0)",

      "--accent": "oklch(0.269 0 0)",
      "--accent-foreground": "oklch(0.985 0 0)",

      "--destructive": "oklch(0.704 0.191 22.216)",

      "--border": "oklch(1 0 0 / 10%)",
      "--input": "oklch(1 0 0 / 15%)",
      "--ring": "oklch(0.556 0 0)",

      "--chart-1": "oklch(0.87 0 0)",
      "--chart-2": "oklch(0.556 0 0)",
      "--chart-3": "oklch(0.439 0 0)",
      "--chart-4": "oklch(0.371 0 0)",
      "--chart-5": "oklch(0.269 0 0)",

      "--sidebar": "oklch(0.205 0 0)",
      "--sidebar-foreground": "oklch(0.985 0 0)",

      "--sidebar-primary": "oklch(0.488 0.243 264.376)",
      "--sidebar-primary-foreground": "oklch(0.985 0 0)",

      "--sidebar-accent": "oklch(0.269 0 0)",
      "--sidebar-accent-foreground": "oklch(0.985 0 0)",

      "--sidebar-border": "oklch(1 0 0 / 10%)",
      "--sidebar-ring": "oklch(0.556 0 0)",
    },
  },

  underground: {
    id: "Underground",
    name: "Underground",
    preview: "#49785B",

    light: {
      "--background": "lab(98.1436% -.271708 -.77728)",
      "--foreground": "lab(27.0279% -1.4068 -11.555)",

      "--card": "lab(100% 0 0)",
      "--card-foreground": "lab(27.0279% -1.4068 -11.555)",

      "--popover": "lab(100% 0 0)",
      "--popover-foreground": "lab(27.0279% -1.4068 -11.555)",

      "--primary": "lab(46.5738% -22.0596 10.6867)",
      "--primary-foreground": "var(--color-white)",

      "--secondary": "lab(97.0916% 1.44541 -.917399)",
      "--secondary-foreground": "lab(35.6239% -1.53601 -11.3232)",

      "--muted": "lab(96.3679% -.624329 -1.79989)",
      "--muted-foreground": "lab(48.1485% -1.72007 -12.1647)",

      "--accent": "lab(95.2598% -7.46852 3.09606)",
      "--accent-foreground": "lab(35.6239% -1.53601 -11.3232)",

      "--destructive": "lab(48.4493% 77.4328 61.5452)",

      "--border": "lab(91.7435% -.739306 -3.49175)",
      "--input": "lab(91.7435% -.739306 -3.49175)",
      "--ring": "lab(46.5738% -22.0596 10.6867)",

      "--chart-1": "lab(46.5738% -22.0596 10.6867)",
      "--chart-2": "lab(49.4622% 26.3981 -12.5849)",
      "--chart-3": "lab(84.7759% -23.4849 10.0465)",
      "--chart-4": "lab(79.6055% 12.6302 -7.35737)",
      "--chart-5": "lab(97.7743% -3.03698 1.21593)",

      "--radius": "0.625rem",

      "--sidebar": "lab(96.3679% -.624329 -1.79989)",
      "--sidebar-foreground": "lab(27.0279% -1.4068 -11.555)",

      "--sidebar-primary": "lab(46.5738% -22.0596 10.6867)",
      "--sidebar-primary-foreground": "var(--color-white)",

      "--sidebar-accent": "lab(95.2598% -7.46852 3.09606)",
      "--sidebar-accent-foreground": "lab(35.6239% -1.53601 -11.3232)",

      "--sidebar-border": "lab(91.7435% -.739306 -3.49175)",
      "--sidebar-ring": "lab(46.5738% -22.0596 10.6867)",
    },

    dark: {
      "--background": "lab(1.83775% .58981 -6.09992)",
      "--foreground": "lab(91.7435% -.739306 -3.49175)",

      "--card": "lab(7.9124% .767998 -11.0781)",
      "--card-foreground": "lab(91.7435% -.739306 -3.49175)",

      "--popover": "lab(7.9124% .767998 -11.0781)",
      "--popover-foreground": "lab(91.7435% -.739306 -3.49175)",

      "--primary": "lab(46.5738% -22.0596 10.6867)",
      "--primary-foreground": "var(--color-white)",

      "--secondary": "lab(49.4622% 26.3981 -12.5849)",
      "--secondary-foreground": "var(--color-white)",

      "--muted": "lab(16.217% -.628665 -10.7987)",
      "--muted-foreground": "lab(84.7774% -1.44622 -5.78703)",

      "--accent": "lab(16.217% -.628665 -10.7987)",
      "--accent-foreground": "lab(91.7435% -.739306 -3.49175)",

      "--destructive": "lab(48.4493% 77.4328 61.5452)",

      "--border": "lab(16.217% -.628665 -10.7987)",
      "--input": "lab(27.0279% -1.4068 -11.555)",
      "--ring": "lab(46.5738% -22.0596 10.6867)",

      "--chart-1": "lab(46.5738% -22.0596 10.6867)",
      "--chart-2": "lab(49.4622% 26.3981 -12.5849)",
      "--chart-3": "lab(84.7759% -23.4849 10.0465)",
      "--chart-4": "lab(79.6055% 12.6302 -7.35737)",
      "--chart-5": "lab(97.7743% -3.03698 1.21593)",

      "--sidebar": "lab(7.9124% .767998 -11.0781)",
      "--sidebar-foreground": "lab(91.7435% -.739306 -3.49175)",

      "--sidebar-primary": "lab(46.5738% -22.0596 10.6867)",
      "--sidebar-primary-foreground": "var(--color-white)",

      "--sidebar-accent": "lab(46.5738% -22.0596 10.6867)",
      "--sidebar-accent-foreground": "lab(91.7435% -.739306 -3.49175)",

      "--sidebar-border": "lab(16.217% -.628665 -10.7987)",
      "--sidebar-ring": "lab(46.5738% -22.0596 10.6867)",
    },
  },

  roseGarden: {
    id: "Rose Garden",
    name: "Rose Garden",
    preview: "#E60053",

    light: {
      "--background": "#fbfafa",
      "--foreground": "lab(27.2535% 1.0058 .845325)",

      "--card": "#fbfafa",
      "--card-foreground": "lab(27.2535% 1.0058 .845325)",

      "--popover": "#fbfafa",
      "--popover-foreground": "lab(27.2535% 1.0058 .845325)",

      "--primary": "lab(48.8192% 78.2312 23.1321)",
      "--primary-foreground": "var(--color-white)",

      "--secondary": "lab(96.3266% 4.76888 .577116)",
      "--secondary-foreground": "lab(34.7842% 58.3275 13.9669)",

      "--muted": "lab(94.9617% .583053 .456464)",
      "--muted-foreground": "lab(48.2697% 1.11762 .929284)",

      "--accent": "lab(93.0369% 9.48715 1.13533)",
      "--accent-foreground": "lab(41.4822% 68.9515 20.4481)",

      "--destructive": "lab(48.4493% 77.4328 61.5452)",

      "--border": "lab(91.0118% .803679 .633419)",
      "--input": "lab(91.0118% .803679 .633419)",
      "--ring": "lab(48.8192% 78.2312 23.1321)",

      "--chart-1": "lab(48.8192% 78.2312 23.1321)",
      "--chart-2": "lab(64.5436% 61.3992 10.851)",
      "--chart-3": "lab(76.9643% 37.3633 4.7612)",
      "--chart-4": "lab(86.9944% 18.8335 1.61705)",
      "--chart-5": "lab(93.0369% 9.48715 1.13533)",

      "--radius": "0.625rem",

      "--sidebar": "lab(94.9617% .583053 .456464)",
      "--sidebar-foreground": "lab(27.2535% 1.0058 .845325)",

      "--sidebar-primary": "lab(48.8192% 78.2312 23.1321)",
      "--sidebar-primary-foreground": "var(--color-white)",

      "--sidebar-accent": "lab(93.0369% 9.48715 1.13533)",
      "--sidebar-accent-foreground": "lab(41.4822% 68.9515 20.4481)",

      "--sidebar-border": "lab(91.0118% .803679 .633419)",
      "--sidebar-ring": "lab(48.8192% 78.2312 23.1321)",
    },
    dark: {
      "--background": "lab(2.81826% .383288 .283304)",
      "--foreground": "lab(91.0118% .803679 .633419)",

      "--card": "lab(2.81826% .383288 .283304)",
      "--card-foreground": "lab(91.0118% .803679 .633419)",

      "--popover": "lab(2.81826% .383288 .283304)",
      "--popover-foreground": "lab(91.0118% .803679 .633419)",

      "--primary": "lab(48.8192% 78.2312 23.1321)",
      "--primary-foreground": "var(--color-white)",

      "--secondary": "lab(76.9643% 37.3633 4.7612)",
      "--secondary-foreground": "lab(91.0118% .803679 .633419)",

      "--muted": "lab(8.57058% .804909 .638965)",
      "--muted-foreground": "lab(66.193% 1.04955 .837696)",

      "--accent": "lab(8.57058% .804909 .638965)",
      "--accent-foreground": "lab(91.0118% .803679 .633419)",

      "--destructive": "lab(48.4493% 77.4328 61.5452)",

      "--border": "lab(15.1341% .885889 .707406)",
      "--input": "lab(27.2535% 1.0058 .845325)",
      "--ring": "lab(48.8192% 78.2312 23.1321)",

      "--chart-1": "lab(48.8192% 78.2312 23.1321)",
      "--chart-2": "lab(86.9944% 18.8335 1.61705)",
      "--chart-3": "lab(64.5436% 61.3992 10.851)",
      "--chart-4": "lab(76.9643% 37.3633 4.7612)",
      "--chart-5": "lab(93.0369% 9.48715 1.13533)",

      "--sidebar": "lab(15.1341% .885889 .707406)",
      "--sidebar-foreground": "lab(91.0118% .803679 .633419)",

      "--sidebar-primary": "lab(48.8192% 78.2312 23.1321)",
      "--sidebar-primary-foreground": "var(--color-white)",

      "--sidebar-accent": "lab(48.8192% 78.2312 23.1321)",
      "--sidebar-accent-foreground": "lab(91.0118% .803679 .633419)",

      "--sidebar-border": "lab(15.1341% .885889 .707406)",
      "--sidebar-ring": "lab(48.8192% 78.2312 23.1321)",
    },
  },
};

function createTheme(name, preview, hue) {
  const color = (lightness, chroma) => `oklch(${lightness} ${chroma} ${hue})`;
  const lightPrimary = color(0.46, 0.14);
  const darkPrimary = color(0.78, 0.12);

  return {
    id: name,
    name,
    preview,
    light: {
      ...baseThemes.default.light,
      "--background": color(0.985, 0.006),
      "--foreground": color(0.23, 0.025),
      "--card-foreground": color(0.23, 0.025),
      "--popover-foreground": color(0.23, 0.025),
      "--primary": lightPrimary,
      "--secondary": color(0.95, 0.025),
      "--secondary-foreground": color(0.3, 0.05),
      "--muted": color(0.96, 0.012),
      "--muted-foreground": color(0.48, 0.025),
      "--accent": color(0.93, 0.04),
      "--accent-foreground": color(0.3, 0.06),
      "--border": color(0.9, 0.02),
      "--input": color(0.9, 0.02),
      "--ring": lightPrimary,
      "--chart-1": lightPrimary,
      "--chart-2": color(0.58, 0.13),
      "--chart-3": color(0.68, 0.11),
      "--chart-4": color(0.78, 0.08),
      "--chart-5": color(0.87, 0.05),
      "--sidebar": color(0.97, 0.012),
      "--sidebar-foreground": color(0.23, 0.025),
      "--sidebar-primary": lightPrimary,
      "--sidebar-accent": color(0.93, 0.04),
      "--sidebar-accent-foreground": color(0.3, 0.06),
      "--sidebar-border": color(0.9, 0.02),
      "--sidebar-ring": lightPrimary,
    },
    dark: {
      ...baseThemes.default.dark,
      "--background": color(0.16, 0.018),
      "--foreground": color(0.95, 0.01),
      "--card": color(0.21, 0.023),
      "--card-foreground": color(0.95, 0.01),
      "--popover": color(0.21, 0.023),
      "--popover-foreground": color(0.95, 0.01),
      "--primary": darkPrimary,
      "--primary-foreground": color(0.19, 0.03),
      "--secondary": color(0.27, 0.035),
      "--secondary-foreground": color(0.95, 0.01),
      "--muted": color(0.25, 0.025),
      "--muted-foreground": color(0.75, 0.025),
      "--accent": color(0.3, 0.045),
      "--accent-foreground": color(0.96, 0.015),
      "--border": color(0.32, 0.025),
      "--input": color(0.35, 0.025),
      "--ring": darkPrimary,
      "--chart-1": darkPrimary,
      "--chart-2": color(0.68, 0.13),
      "--chart-3": color(0.59, 0.12),
      "--chart-4": color(0.5, 0.1),
      "--chart-5": color(0.42, 0.08),
      "--sidebar": color(0.19, 0.022),
      "--sidebar-foreground": color(0.95, 0.01),
      "--sidebar-primary": darkPrimary,
      "--sidebar-primary-foreground": color(0.19, 0.03),
      "--sidebar-accent": color(0.3, 0.045),
      "--sidebar-accent-foreground": color(0.96, 0.015),
      "--sidebar-border": color(0.32, 0.025),
      "--sidebar-ring": darkPrimary,
    },
  };
}

function createVividTheme(name, preview, hue, darkPrimary) {
  const theme = createTheme(name, preview, hue);

  return {
    ...theme,
    light: {
      ...theme.light,
      "--primary": preview,
      "--ring": preview,
      "--chart-1": preview,
      "--sidebar-primary": preview,
      "--sidebar-ring": preview,
      "--accent": `oklch(0.9 0.075 ${hue})`,
      "--sidebar-accent": `oklch(0.9 0.075 ${hue})`,
    },
    dark: {
      ...theme.dark,
      "--primary": darkPrimary,
      "--ring": darkPrimary,
      "--chart-1": darkPrimary,
      "--sidebar-primary": darkPrimary,
      "--sidebar-ring": darkPrimary,
      "--accent": `oklch(0.32 0.09 ${hue})`,
      "--sidebar-accent": `oklch(0.32 0.09 ${hue})`,
    },
  };
}

export const themes = {
  ...baseThemes,
  midnightOrbit: createTheme("Midnight Orbit", "#7c3aed", 295),
  oceanPulse: createTheme("Ocean Pulse", "#2563eb", 255),
  arcticAurora: createTheme("Arctic Aurora", "#0891b2", 205),
  solarFlare: createTheme("Solar Flare", "#d97706", 70),
  emberGlow: createTheme("Ember Glow", "#ea580c", 40),
  electricViolet: createVividTheme("Electric Violet", "#7900d2", 300, "#d39bff"),
  neonCherry: createVividTheme("Neon Cherry", "#c90070", 350, "#ff91c5"),
  hyperBlue: createVividTheme("Hyper Blue", "#004dd4", 260, "#8db5ff"),
  acidLime: createVividTheme("Acid Lime", "#397900", 135, "#a8ef36"),
};

