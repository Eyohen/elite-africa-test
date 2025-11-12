export {}; // makes this a module

declare global {
  interface Window {
    webpayCheckout?: (options: any) => void;
    ethereum?: any;
    Web3: any;
  }
}

declare module "wagmi" {
  interface Register {
    config: typeof config;
  }
}
