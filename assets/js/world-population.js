// World population on 1 July of each year: UN World Population Prospects 2024
// (medium variant), as listed on worldometers.info.
const ESTIMATES = [
  [2026, 8_300_678_396],
  [2027, 8_369_094_344],
  [2028, 8_436_618_886],
  [2029, 8_503_285_323],
  [2030, 8_569_124_911],
  [2031, 8_634_119_333],
  [2032, 8_698_229_812],
  [2033, 8_761_449_081],
  [2034, 8_823_784_909],
  [2035, 8_885_210_181],
].map(([year, population]) => [Date.UTC(year, 6, 1), population]);

/**
 * Estimates the world population at a moment by drawing a straight line between
 * the yearly figures. Outside 2026–2035, the nearest year's trend carries on.
 */
export function worldPopulation(time = Date.now()) {
  const next = ESTIMATES.findIndex(([start]) => start > time);
  const i = next === -1 ? ESTIMATES.length - 2 : Math.max(next - 1, 0);
  const [t0, p0] = ESTIMATES[i];
  const [t1, p1] = ESTIMATES[i + 1];
  return Math.floor(p0 + ((p1 - p0) * (time - t0)) / (t1 - t0));
}
