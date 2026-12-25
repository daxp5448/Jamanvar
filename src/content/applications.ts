export const APPLICATIONS = [
  {
    id: "kiosk",
    name: "JAMANVAAR Kiosk",
    shortName: "Kiosk",
    description:
      "Self-service ordering application that allows customers to browse menus, customize dishes and place orders directly from a kiosk.",
    platform: "Windows & Android",
    version: "Dec 25, 2026",
    installer: "jamanvaar-kiosk.exe",
    apk: "jamanvaar-kiosk.apk",
    downloadLabel: "Download Kiosk",
    downloadUrl:
      "https://system.kelviontech.in/downloads/2026-12-25/jamanvaar-kiosk.exe",
    apkUrl:
      "https://system.kelviontech.in/downloads/2026-12-25/jamanvaar-kiosk.apk",
  },
  {
    id: "pos",
    name: "JAMANVAAR POS",
    shortName: "POS",
    description:
      "Fast and reliable restaurant billing application for handling orders, payments and everyday counter operations.",
    platform: "Windows & Android",
    version: "Dec 25, 2026",
    installer: "jamanvaar-pos.exe",
    apk: "jamanvaar-pos.apk",
    downloadLabel: "Download POS",
    downloadUrl:
      "https://system.kelviontech.in/downloads/2026-12-25/jamanvaar-pos.exe",
    apkUrl:
      "https://system.kelviontech.in/downloads/2026-12-25/jamanvaar-pos.apk",
  },
  {
    id: "restaurant-admin",
    name: "JAMANVAAR Restaurant Admin",
    shortName: "Restaurant Admin",
    description:
      "Manage your restaurant operations, menu, orders, staff and business settings through the dedicated administration application.",
    platform: "Windows & Android",
    version: "Dec 25, 2026",
    installer: "jamanvaar-pos-admin.exe",
    apk: "jamanvaar-pos-admin.apk",
    downloadLabel: "Download Restaurant Admin",
    downloadUrl:
      "https://system.kelviontech.in/downloads/2026-12-25/jamanvaar-pos-admin.exe",
    apkUrl:
      "https://system.kelviontech.in/downloads/2026-12-25/jamanvaar-pos-admin.apk",
  },
  {
    id: "captain",
    name: "JAMANVAAR Captain",
    shortName: "Captain",
    description:
      "A dedicated application for restaurant captains to manage tables, take customer orders and coordinate service operations.",
    platform: "Windows & Android",
    version: "Dec 25, 2026",
    installer: "jamanvaar-captain.exe",
    apk: "jamanvaar-captain.apk",
    downloadLabel: "Download Captain",
    downloadUrl:
      "https://system.kelviontech.in/downloads/2026-12-25/jamanvaar-captain.exe",
    apkUrl:
      "https://system.kelviontech.in/downloads/2026-12-25/jamanvaar-captain.apk",
  },
  {
    id: "kds",
    name: "JAMANVAAR KDS",
    shortName: "KDS",
    description:
      "Kitchen Display System for managing incoming orders, monitoring preparation progress and coordinating kitchen operations.",
    platform: "Windows & Android",
    version: "Dec 25, 2026",
    installer: "jamanvaar-kds.exe",
    apk: "jamanvaar-kds.apk",
    downloadLabel: "Download KDS",
    downloadUrl:
      "https://system.kelviontech.in/downloads/2026-12-25/jamanvaar-kds.exe",
    apkUrl:
      "https://system.kelviontech.in/downloads/2026-12-25/jamanvaar-kds.apk",
  },
] as const;

export type ApplicationId = (typeof APPLICATIONS)[number]["id"];
