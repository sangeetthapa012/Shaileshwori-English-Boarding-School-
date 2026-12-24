/**
 * Official School Crest / Logo component
 */
import { esc } from '../dom.js';

export const SCHOOL_LOGO_SRC =
  './assets/aistudio/file_00000000573882089da9cac4151a5f82_07b0e54f.png';

export function renderSchoolCrest({ size = 38, ui, className = '' } = {}) {
  const alt = ui?.header?.logoAlt || 'Shaileshwori English Boarding School emblem';
  return `<span
    style="width:${size}px;height:${size}px"
    class="inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-slate-200/80 dark:ring-slate-700/80 ${className}"
  >
    <img
      src="${SCHOOL_LOGO_SRC}"
      alt="${esc(alt)}"
      width="${size}"
      height="${size}"
      referrerpolicy="no-referrer"
      class="h-full w-full scale-[1.06] object-cover"
    />
  </span>`;
}
