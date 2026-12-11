export type SectionId =
  | 'top'
  | 'about'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'education'
  | 'contact';

export type VibeMode = 'adaptive' | 'aurora' | 'solar' | 'cyber' | 'prism';

export interface ColorWorld {
  id: SectionId;
  name: string;
  primary: string;
  secondary: string;
  tertiary: string;
  surfaceTint: string;
  huePrimary: number;
  hueSecondary: number;
}

export const SECTION_COLOR_WORLDS: Record<SectionId, ColorWorld> = {
  top: {
    id: 'top',
    name: 'Glacier Electric',
    primary: '#38bdf8',
    secondary: '#818cf8',
    tertiary: '#facc15',
    surfaceTint: 'rgba(56, 189, 248, 0.14)',
    huePrimary: 199,
    hueSecondary: 238,
  },
  about: {
    id: 'about',
    name: 'Emerald Aurora',
    primary: '#34d399',
    secondary: '#22d3ee',
    tertiary: '#a3e635',
    surfaceTint: 'rgba(52, 211, 153, 0.14)',
    huePrimary: 160,
    hueSecondary: 188,
  },
  skills: {
    id: 'skills',
    name: 'Solar Coral',
    primary: '#fb923c',
    secondary: '#f43f5e',
    tertiary: '#facc15',
    surfaceTint: 'rgba(251, 146, 60, 0.14)',
    huePrimary: 25,
    hueSecondary: 348,
  },
  experience: {
    id: 'experience',
    name: 'Violet Pulse',
    primary: '#a855f7',
    secondary: '#ec4899',
    tertiary: '#38bdf8',
    surfaceTint: 'rgba(168, 85, 247, 0.14)',
    huePrimary: 271,
    hueSecondary: 330,
  },
  projects: {
    id: 'projects',
    name: 'Cyber Lime',
    primary: '#a3e635',
    secondary: '#22d3ee',
    tertiary: '#818cf8',
    surfaceTint: 'rgba(163, 230, 53, 0.13)',
    huePrimary: 83,
    hueSecondary: 188,
  },
  education: {
    id: 'education',
    name: 'Amber Gold',
    primary: '#facc15',
    secondary: '#fb923c',
    tertiary: '#34d399',
    surfaceTint: 'rgba(250, 204, 21, 0.13)',
    huePrimary: 48,
    hueSecondary: 27,
  },
  contact: {
    id: 'contact',
    name: 'Magenta Horizon',
    primary: '#f472b6',
    secondary: '#6366f1',
    tertiary: '#22d3ee',
    surfaceTint: 'rgba(244, 114, 182, 0.14)',
    huePrimary: 330,
    hueSecondary: 239,
  },
};

export const VIBE_PRESETS: Record<Exclude<VibeMode, 'adaptive'>, ColorWorld> = {
  aurora: SECTION_COLOR_WORLDS.about,
  solar: SECTION_COLOR_WORLDS.skills,
  cyber: SECTION_COLOR_WORLDS.projects,
  prism: SECTION_COLOR_WORLDS.experience,
};

export function resolveActiveWorld(activeSection: SectionId, vibeMode: VibeMode): ColorWorld {
  if (vibeMode === 'adaptive') {
    return SECTION_COLOR_WORLDS[activeSection] ?? SECTION_COLOR_WORLDS.top;
  }
  return VIBE_PRESETS[vibeMode];
}

export interface TiltCalculation {
  rx: number;
  ry: number;
  mx: number;
  my: number;
}

export function computeTiltAngles(
  px: number,
  py: number,
  intensity = 8
): TiltCalculation {
  const clampedX = Math.max(0, Math.min(1, px));
  const clampedY = Math.max(0, Math.min(1, py));
  const rx = Number(((0.5 - clampedY) * intensity).toFixed(2));
  const ry = Number(((clampedX - 0.5) * intensity).toFixed(2));
  const mx = Number((clampedX * 100).toFixed(1));
  const my = Number((clampedY * 100).toFixed(1));
  return { rx, ry, mx, my };
}
