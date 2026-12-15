import {colord} from 'colord';
import RootViewBackground from './NativeRootViewBackground';

export function setRootViewBackgroundColor(color: string) {
  const parsedColor = colord(color);
  RootViewBackground.setBackground(
    parsedColor.toRgb().r,
    parsedColor.toRgb().g,
    parsedColor.toRgb().b,
    255,
  );
}
