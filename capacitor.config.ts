import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.18e4261512b446f6bc3b6c7b6d577e33',
  appName: 'FoodSnap AI',
  webDir: 'dist',
  server: {
    url: "https://18e42615-12b4-46f6-bc3b-6c7b6d577e33.lovableproject.com?forceHideBadge=true",
    cleartext: true
  },
  plugins: {
    Camera: {
      permissions: ["camera", "photos"]
    }
  }
};

export default config;