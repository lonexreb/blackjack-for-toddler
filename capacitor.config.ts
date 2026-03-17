import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.cardfun.toddlerblackjack",
  appName: "Card Fun!",
  webDir: "dist",
  server: {
    // Uncomment for live-reload during development:
    // url: "http://YOUR_LAN_IP:5173",
    // cleartext: true,
  },
  ios: {
    contentInset: "always",
    backgroundColor: "#fcb69f",
    preferredContentMode: "mobile",
  },
};

export default config;
