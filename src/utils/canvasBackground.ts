import { AppSettings, CanvasBackground } from '../types/settings';

type Rgba = [number, number, number, number];

const CANVAS_BACKGROUNDS: Record<Exclude<CanvasBackground, 'theme'>, { rgb: Rgba; className: string }> = {
  black: { rgb: [0, 0, 0, 1.0], className: 'bg-black' },
  'dark-grey': { rgb: [48 / 255, 48 / 255, 48 / 255, 1.0], className: 'bg-[#303030]' },
  'mid-grey': { rgb: [128 / 255, 128 / 255, 128 / 255, 1.0], className: 'bg-[#808080]' },
  white: { rgb: [1, 1, 1, 1.0], className: 'bg-white' },
};

export const CANVAS_BACKGROUND_OPTIONS: Array<CanvasBackground> = ['theme', 'black', 'dark-grey', 'mid-grey', 'white'];

export const getCanvasBackground = (settings: AppSettings | null | undefined): CanvasBackground => {
  const background = settings?.editorCanvasBackground;
  if (background && CANVAS_BACKGROUND_OPTIONS.includes(background)) {
    return background;
  }
  return settings?.editorNeutralGreyBg ? 'mid-grey' : 'theme';
};

export const canvasBackgroundRgb = (background: CanvasBackground, themeRgb: Rgba): Rgba =>
  background === 'theme' ? themeRgb : CANVAS_BACKGROUNDS[background].rgb;

export const canvasBackgroundClass = (background: CanvasBackground): string =>
  background === 'theme' ? 'bg-bg-secondary' : CANVAS_BACKGROUNDS[background].className;
