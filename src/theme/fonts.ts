import { loadFont as loadKantumruy } from "@remotion/google-fonts/KantumruyPro";
import { loadFont as loadNoto } from "@remotion/google-fonts/NotoSansKhmer";

// Headlines / numbers
export const { fontFamily: HEADLINE_FONT } = loadKantumruy("normal", {
  weights: ["500", "600", "700"],
  subsets: ["khmer", "latin"],
});

// Body copy
export const { fontFamily: BODY_FONT } = loadNoto("normal", {
  weights: ["400", "500", "600"],
  subsets: ["khmer", "latin"],
});
