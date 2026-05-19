/**
 * Configuration of available Spine skeletons and their properties
 */

export const SPINE_ASSETS = {
  spineboy: {
    name: "Spineboy",
    versions: ["pma", "pro"],
    description: "Demo character",
    defaultAnimation: "portal",
    alternateAnimations: ["run", "walk", "jump"],
  },
  coin_electric: {
    name: "Electric Coin",
    versions: [1, 2, 3, 4],
    description: "Animated electric coin effect",
    defaultAnimation: undefined, // Will auto-detect
  },
  jackpot_flash: {
    name: "Jackpot Flash",
    versions: [1, 2, 3, 4],
    description: "Jackpot celebration animation",
    defaultAnimation: undefined,
  },
  thunder_bolt: {
    name: "Thunder Bolt",
    versions: [1, 2, 3, 4],
    description: "Lightning strike effect",
    defaultAnimation: undefined,
  },
  thunder_ring: {
    name: "Thunder Ring",
    versions: [1, 2, 3, 4],
    description: "Electrical ring animation",
    defaultAnimation: undefined,
  },
  wild_storm: {
    name: "Wild Storm",
    versions: [1, 2, 3, 4],
    description: "Storm animation effect",
    defaultAnimation: undefined,
  },
} as const;

// Helper function to get asset path
export function getSpinePath(
  skeleton: keyof typeof SPINE_ASSETS,
  version: string | number = "pma"
): { json: string; atlas: string } {
  if (skeleton === "spineboy") {
    const versionStr = version === "pma" || version === "pro" ? version : "pma";
    return {
      json: `/assets/spine/spineboy-${versionStr}.json`,
      atlas: `/assets/spine/spineboy-${versionStr}.atlas`,
    };
  } else {
    const vNum = version === "pma" ? 1 : Number(version) || 1;
    if (vNum === 1) {
      return {
        json: `/assets/spine/${skeleton}/${skeleton}.json`,
        atlas: `/assets/spine/${skeleton}/${skeleton}.atlas`,
      };
    } else {
      return {
        json: `/assets/spine/${skeleton}_v${vNum}/${skeleton}_v${vNum}.json`,
        atlas: `/assets/spine/${skeleton}_v${vNum}/${skeleton}_v${vNum}.atlas`,
      };
    }
  }
}
