/**
 * Shared color & theme utilities for Triply's "Nature & Aurora" design system.
 * Single source of truth for category colors, climate indicators, and aurora CTAs.
 */

export const AURORA_TEXT_GRADIENT =
  "bg-gradient-to-r from-emerald-300 via-teal-200 to-sky-300 bg-clip-text text-transparent";

export const AURORA_CTA_CLASS =
  "bg-gradient-to-r from-emerald-300 via-teal-200 to-sky-300 font-semibold text-black shadow-[0_0_25px_rgba(52,211,153,0.35)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_38px_rgba(52,211,153,0.5)] active:scale-95";

export interface CategoryColorTheme {
  badge: string;        // Tailwind classes for compact pill badges
  activeFilter: string; // Tailwind classes for active filter / interest chips
  text: string;         // Text color class
  glow: string;         // Hex/rgba string for box-shadows or radial gradients
  dot: string;          // Background color class for indicators
  icon: string;         // Matching unicode icon
}

export function getCategoryTheme(category?: string): CategoryColorTheme {
  const norm = (category || "").toLowerCase();

  if (norm.includes("nature")) {
    return {
      badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
      activeFilter:
        "border-emerald-400 bg-emerald-500/20 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.35)] font-semibold",
      text: "text-emerald-400",
      glow: "rgba(16, 185, 129, 0.55)",
      dot: "bg-emerald-400",
      icon: "🌿",
    };
  }
  if (norm.includes("mountain")) {
    return {
      badge: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
      activeFilter:
        "border-cyan-400 bg-cyan-500/20 text-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.35)] font-semibold",
      text: "text-cyan-400",
      glow: "rgba(6, 182, 212, 0.55)",
      dot: "bg-cyan-400",
      icon: "🏔️",
    };
  }
  if (norm.includes("food") || norm.includes("culinary")) {
    return {
      badge: "bg-amber-500/15 text-amber-300 border-amber-500/30",
      activeFilter:
        "border-amber-400 bg-amber-500/20 text-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.35)] font-semibold",
      text: "text-amber-400",
      glow: "rgba(245, 158, 11, 0.55)",
      dot: "bg-amber-400",
      icon: "🍜",
    };
  }
  if (norm.includes("culture") || norm.includes("historic")) {
    return {
      badge: "bg-purple-500/15 text-purple-300 border-purple-500/30",
      activeFilter:
        "border-purple-400 bg-purple-500/20 text-purple-300 shadow-[0_0_20px_rgba(168,85,247,0.35)] font-semibold",
      text: "text-purple-400",
      glow: "rgba(168, 85, 247, 0.55)",
      dot: "bg-purple-400",
      icon: "🏛️",
    };
  }
  if (norm.includes("coastal") || norm.includes("beach") || norm.includes("island")) {
    return {
      badge: "bg-sky-500/15 text-sky-300 border-sky-500/30",
      activeFilter:
        "border-sky-400 bg-sky-500/20 text-sky-300 shadow-[0_0_20px_rgba(14,165,233,0.35)] font-semibold",
      text: "text-sky-400",
      glow: "rgba(14, 165, 233, 0.55)",
      dot: "bg-sky-400",
      icon: "🌊",
    };
  }
  if (norm.includes("adventure")) {
    return {
      badge: "bg-orange-500/15 text-orange-300 border-orange-500/30",
      activeFilter:
        "border-orange-400 bg-orange-500/20 text-orange-300 shadow-[0_0_20px_rgba(249,115,22,0.35)] font-semibold",
      text: "text-orange-400",
      glow: "rgba(249, 115, 22, 0.55)",
      dot: "bg-orange-400",
      icon: "🧗",
    };
  }
  if (norm.includes("cit") || norm.includes("urban")) {
    return {
      badge: "bg-violet-500/15 text-violet-300 border-violet-500/30",
      activeFilter:
        "border-violet-400 bg-violet-500/20 text-violet-300 shadow-[0_0_20px_rgba(139,92,246,0.35)] font-semibold",
      text: "text-violet-400",
      glow: "rgba(139, 92, 246, 0.55)",
      dot: "bg-violet-400",
      icon: "🌆",
    };
  }
  if (norm.includes("sight")) {
    return {
      badge: "bg-sky-500/15 text-sky-300 border-sky-500/30",
      activeFilter:
        "border-sky-400 bg-sky-500/20 text-sky-300 shadow-[0_0_20px_rgba(14,165,233,0.35)] font-semibold",
      text: "text-sky-400",
      glow: "rgba(14, 165, 233, 0.55)",
      dot: "bg-sky-400",
      icon: "📸",
    };
  }
  if (norm.includes("leisure")) {
    return {
      badge: "bg-teal-500/15 text-teal-300 border-teal-500/30",
      activeFilter:
        "border-teal-400 bg-teal-500/20 text-teal-300 shadow-[0_0_20px_rgba(20,184,166,0.35)] font-semibold",
      text: "text-teal-400",
      glow: "rgba(20, 184, 166, 0.55)",
      dot: "bg-teal-400",
      icon: "☕",
    };
  }

  // Fallback
  return {
    badge: "bg-teal-500/15 text-teal-300 border-teal-500/30",
    activeFilter:
      "border-teal-400 bg-teal-500/20 text-teal-300 shadow-[0_0_20px_rgba(20,184,166,0.35)] font-semibold",
    text: "text-teal-400",
    glow: "rgba(20, 184, 166, 0.55)",
    dot: "bg-teal-400",
    icon: "✦",
  };
}

export interface ClimateBadgeInfo {
  badge: string;
  icon: string;
  label: string;
}

export function getClimateBadge(temperatureStr: string): ClimateBadgeInfo {
  const parsed = parseInt(temperatureStr, 10);
  const temp = Number.isNaN(parsed) ? 15 : parsed;

  if (temp <= 10) {
    return {
      badge: "bg-cyan-500/15 text-cyan-300 border-cyan-500/25",
      icon: "❄️",
      label: temperatureStr,
    };
  }
  if (temp >= 20) {
    return {
      badge: "bg-amber-500/15 text-amber-300 border-amber-500/25",
      icon: "☀️",
      label: temperatureStr,
    };
  }
  return {
    badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/25",
    icon: "⛅",
    label: temperatureStr,
  };
}
