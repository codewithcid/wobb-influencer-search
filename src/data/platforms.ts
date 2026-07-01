import type { Platform } from "@/types";

export interface PlatformConfig {
  id: Platform;
  label: string;
  /** Tailwind gradient utility used for the platform's brand accent. */
  gradient: string;
  /** Solid brand color used for rings / subtle backgrounds. */
  color: string;
}

export const PLATFORMS: PlatformConfig[] = [
  {
    id: "instagram",
    label: "Instagram",
    gradient: "from-[#f58529] via-[#dd2a7b] to-[#8134af]",
    color: "#dd2a7b",
  },
  {
    id: "youtube",
    label: "YouTube",
    gradient: "from-[#ff4e45] to-[#ff0000]",
    color: "#ff0000",
  },
  {
    id: "tiktok",
    label: "TikTok",
    gradient: "from-[#25f4ee] via-[#111] to-[#fe2c55]",
    color: "#fe2c55",
  },
];

const PLATFORM_MAP = new Map(PLATFORMS.map((p) => [p.id, p]));

export function getPlatform(id: Platform): PlatformConfig {
  return PLATFORM_MAP.get(id) ?? PLATFORMS[0];
}

export function getPlatformLabel(id: Platform): string {
  return getPlatform(id).label;
}

export function isPlatform(value: string): value is Platform {
  return PLATFORM_MAP.has(value as Platform);
}
