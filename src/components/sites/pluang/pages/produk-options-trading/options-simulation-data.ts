import type { SimulationPoint } from "../../shared/simulation-chart";

interface OptionSide {
  /** Contract price in dollars, also the amount put into the stock for comparison. */
  premium: number;
  /** Profit at a 0, 2.5, 5, 10, 15 and 20 percent move. */
  points: SimulationPoint[];
}

export interface OptionStock {
  symbol: string;
  icon: string;
  price: string;
  call: OptionSide;
  put: OptionSide;
}

/** The fixed example figures on pluang.com. */
export const OPTION_STOCKS: OptionStock[] = [
  {
    symbol: "SPY",
    icon: "spyOptnIcon.webp",
    price: "543.01",
    call: {
      premium: 506,
      points: [{ gain: 0, spot: 0 }, { gain: 936, spot: 12.65 }, { gain: 2274, spot: 25.3 }, { gain: 4664, spot: 50.6 }, { gain: 8232, spot: 75.9 }, { gain: 8930, spot: 101.2 }],
    },
    put: {
      premium: 541,
      points: [{ gain: 0, spot: 0 }, { gain: 971, spot: -13.53 }, { gain: 2159, spot: -27.05 }, { gain: 5139, spot: -54.1 }, { gain: 5742, spot: -81.15 }, { gain: 6621, spot: -108.2 }],
    },
  },
  {
    symbol: "QQQ",
    icon: "qqqOptnIcon.webp",
    price: "459.66",
    call: {
      premium: 656,
      points: [{ gain: 0, spot: 0 }, { gain: 604, spot: 16.4 }, { gain: 2718, spot: 32.8 }, { gain: 6353, spot: 65.6 }, { gain: 7585, spot: 98.4 }, { gain: 9229, spot: 131.2 }],
    },
    put: {
      premium: 797,
      points: [{ gain: 0, spot: 0 }, { gain: 657, spot: -19.93 }, { gain: 1578, spot: -39.85 }, { gain: 3407, spot: -79.7 }, { gain: 4708, spot: -119.55 }, { gain: 7177, spot: -159.4 }],
    },
  },
  {
    symbol: "AAPL",
    icon: "appleOptnIcon.webp",
    price: "218.36",
    call: {
      premium: 485,
      points: [{ gain: 0, spot: 0 }, { gain: 638, spot: 12.13 }, { gain: 775, spot: 24.25 }, { gain: 1900, spot: 48.5 }, { gain: 2855, spot: 72.75 }, { gain: 3890, spot: 97 }],
    },
    put: {
      premium: 505,
      points: [{ gain: 0, spot: 0 }, { gain: 427, spot: -12.63 }, { gain: 650, spot: -25.25 }, { gain: 1720, spot: -50.5 }, { gain: 2668, spot: -75.75 }, { gain: 3550, spot: -101 }],
    },
  },
  {
    symbol: "TSLA",
    icon: "teslaOptnIcon.webp",
    price: "216.86",
    call: {
      premium: 665,
      points: [{ gain: 0, spot: 0 }, { gain: 440, spot: 16.63 }, { gain: 825, spot: 33.25 }, { gain: 1665, spot: 66.25 }, { gain: 2625, spot: 99.75 }, { gain: 4045, spot: 133 }],
    },
    put: {
      premium: 570,
      points: [{ gain: 0, spot: 0 }, { gain: 410, spot: -14.25 }, { gain: 745, spot: -28.5 }, { gain: 1762, spot: -57 }, { gain: 2735, spot: -85.5 }, { gain: 3615, spot: -114 }],
    },
  },
  {
    symbol: "GOOG",
    icon: "googleOptnIcon.webp",
    price: "172.45",
    call: {
      premium: 287,
      points: [{ gain: 0, spot: 0 }, { gain: 148, spot: 7.76 }, { gain: 468, spot: 14.07 }, { gain: 1488, spot: 28.7 }, { gain: 4073, spot: 43.32 }, { gain: 5254, spot: 57.94 }],
    },
    put: {
      premium: 175,
      points: [{ gain: 0, spot: 0 }, { gain: 430, spot: -4.43 }, { gain: 771, spot: -8.86 }, { gain: 1730, spot: -17.71 }, { gain: 2640, spot: -26.56 }, { gain: 3170, spot: -35.41 }],
    },
  },
  {
    symbol: "NVDA",
    icon: "nvidiaOptnIcon.webp",
    price: "109.21",
    call: {
      premium: 440,
      points: [{ gain: 0, spot: 0 }, { gain: 220, spot: 11.94 }, { gain: 395, spot: 22.67 }, { gain: 660, spot: 44.13 }, { gain: 1531, spot: 66.59 }, { gain: 1980, spot: 88.05 }],
    },
    put: {
      premium: 445,
      points: [{ gain: 0, spot: 0 }, { gain: 95, spot: -11.48 }, { gain: 290, spot: -22.75 }, { gain: 718, spot: -44.29 }, { gain: 1255, spot: -66.83 }, { gain: 1875, spot: -89.37 }],
    },
  },
];
