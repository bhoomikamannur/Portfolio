/**
 * Every screenshot on the site. To fill a slot, save the file as
 * public/images/<path>.png (or .jpg / .jpeg / .webp) and rebuild.
 */
export type Frame = "plain" | "phone" | "browser" | "bare";

export const images = {
  "kiosk-mockup": { path: "kiosk/mockup", width: 1344, height: 840, alt: "Concept mockup of the redesigned home screen on a library kiosk", frame: "plain" },
  "kiosk-mindmap": { path: "kiosk/mindmap", width: 2574, height: 1576, alt: "Mind map of the kiosk screens, starting from the home screen", frame: "plain" },
  "kiosk-wireframes": { path: "kiosk/wireframes", width: 2000, height: 420, alt: "Low-fidelity wireframes: home, My account, and fines with history", frame: "plain" },
  "kiosk-old-fingerprint": { path: "kiosk/before-fingerprint", width: 1078, height: 762, alt: "Existing fingerprint screen", frame: "plain" },
  "kiosk-new-fingerprint": { path: "kiosk/after-fingerprint", width: 1020, height: 722, alt: "Redesigned fingerprint screen", frame: "plain" },
  "kiosk-old-home": { path: "kiosk/before-home", width: 942, height: 666, alt: "Existing home screen", frame: "plain" },
  "kiosk-new-home": { path: "kiosk/after-home", width: 1020, height: 722, alt: "Redesigned home screen", frame: "plain" },
  "kiosk-final-home": { path: "kiosk/final-home", width: 1020, height: 722, alt: "Final home screen", frame: "plain" },
  "kiosk-final-fingerprint": { path: "kiosk/final-fingerprint", width: 1020, height: 722, alt: "Final fingerprint screen", frame: "plain" },
  "kiosk-final-return": { path: "kiosk/final-return", width: 1020, height: 722, alt: "Final return flow", frame: "plain" },
  "kiosk-final-borrow": { path: "kiosk/final-borrow", width: 1020, height: 722, alt: "Final borrow flow", frame: "plain" },
  "kiosk-final-account": { path: "kiosk/final-account", width: 1020, height: 722, alt: "Final account details screen", frame: "plain" },
  "kiosk-final-catalog": { path: "kiosk/final-catalog", width: 1020, height: 722, alt: "Final KRC catalogue screen", frame: "plain" },
  "queue-hero": { path: "queuezero/hero", width: 1536, height: 864, alt: "QueueZero main screen", frame: "browser" },
  "queue-room": { path: "queuezero/room-queue", width: 1536, height: 864, alt: "Room queue view", frame: "browser" },
  "queue-reception": { path: "queuezero/registration", width: 1536, height: 864, alt: "Receptionist registration screen", frame: "browser" },
  "queue-referral": { path: "queuezero/referral", width: 1536, height: 864, alt: "Referral dialog", frame: "browser" },
  "zomato-wf-1": { path: "zomato/wf-1", width: 804, height: 1748, alt: "Low-fidelity wireframe: Restaurant page", frame: "plain" },
  "zomato-wf-2": { path: "zomato/wf-2", width: 804, height: 1748, alt: "Low-fidelity wireframe: Home and search", frame: "plain" },
  "zomato-wf-3": { path: "zomato/wf-3", width: 804, height: 1748, alt: "Low-fidelity wireframe: Search results", frame: "plain" },
  "zomato-wf-4": { path: "zomato/wf-4", width: 804, height: 1748, alt: "Low-fidelity wireframe: Select to compare", frame: "plain" },
  "zomato-wf-5": { path: "zomato/wf-5", width: 804, height: 1748, alt: "Low-fidelity wireframe: Compare", frame: "plain" },
  "zomato-wf-6": { path: "zomato/wf-6", width: 804, height: 1748, alt: "Low-fidelity wireframe: Dish detail", frame: "plain" },
  "zomato-results": { path: "zomato/search-results", width: 804, height: 1748, alt: "Search results with a Compare action", frame: "phone" },
  "zomato-select": { path: "zomato/select", width: 804, height: 1748, alt: "Selecting restaurants to compare", frame: "phone" },
  "zomato-compare": { path: "zomato/compare", width: 804, height: 1748, alt: "Side by side comparison", frame: "phone" },
  "zomato-cart": { path: "zomato/cart", width: 804, height: 1748, alt: "Cart screen", frame: "phone" },
  "eventora-feed": { path: "eventora/feed", width: 1080, height: 2245, alt: "Community feed", frame: "phone" },
  "eventora-calendar": { path: "eventora/calendar", width: 1080, height: 2245, alt: "Shared calendar", frame: "phone" },
  "eventora-clash": { path: "eventora/clash", width: 1080, height: 2245, alt: "Clash warning", frame: "phone" },
  "eventora-thread": { path: "eventora/thread", width: 1080, height: 2245, alt: "Club thread", frame: "phone" },
  "eventora-canva-home": { path: "eventora/canva-home", width: 640, height: 1149, alt: "Canva mockup: home screen", frame: "bare" },
  "eventora-canva-communities": { path: "eventora/canva-communities", width: 640, height: 1149, alt: "Canva mockup: communities screen", frame: "bare" },
  "eventora-canva-club": { path: "eventora/canva-club", width: 640, height: 1149, alt: "Canva mockup: club screen", frame: "bare" },
  "eventora-canva-login": { path: "eventora/canva-login", width: 640, height: 1138, alt: "Canva mockup: login screen", frame: "bare" },
  "eventora-canva-calendar": { path: "eventora/canva-calendar", width: 640, height: 1143, alt: "Canva mockup: calendar screen", frame: "bare" },
  "eventora-canva-threads": { path: "eventora/canva-threads", width: 640, height: 1143, alt: "Canva mockup: threads screen", frame: "bare" },
  "eventora-sketch-home": { path: "eventora/sketch-home", width: 760, height: 1040, alt: "Hand-drawn wireframe of the home screen", frame: "plain" },
  "eventora-sketch-club": { path: "eventora/sketch-club", width: 760, height: 1040, alt: "Hand-drawn wireframe of a club page", frame: "plain" },
  "eventora-sketch-calendar": { path: "eventora/sketch-calendar", width: 760, height: 1040, alt: "Hand-drawn wireframe of the calendar", frame: "plain" },
  "eventora-sketch-profile": { path: "eventora/sketch-profile", width: 760, height: 1040, alt: "Hand-drawn wireframe of the profile screen", frame: "plain" },
} satisfies Record<string, { path: string; width: number; height: number; alt: string; frame: Frame }>;

export type ShotId = keyof typeof images;
