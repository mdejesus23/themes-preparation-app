import { useMatch } from 'react-router-dom';
import useReadingSettingsStore, {
  MAX_READING_SCALE,
  MIN_READING_SCALE,
} from '../store/readingSettingsStore';

const sizeButton =
  'flex h-8 min-w-8 items-center justify-center rounded-md px-1.5 text-textPrimary transition-colors hover:bg-bgSecondary disabled:cursor-not-allowed disabled:opacity-40';

// A−/100%/A+ text size control. Renders only on a Liturgy of the Hours
// reading page (app or public route), so it's safe to drop into any header.
function FontSizeControl() {
  const appMatch = useMatch('/liturgy-of-the-hours/:liturgyId');
  const publicMatch = useMatch('/public/liturgy-of-the-hours/:liturgyId');

  const scale = useReadingSettingsStore((s) => s.readingScale);
  const increase = useReadingSettingsStore((s) => s.increaseReadingScale);
  const decrease = useReadingSettingsStore((s) => s.decreaseReadingScale);
  const reset = useReadingSettingsStore((s) => s.resetReadingScale);

  if (!appMatch && !publicMatch) return null;

  return (
    <div
      role="group"
      aria-label="Text size"
      className="flex items-center gap-0.5 rounded-lg border border-borderColor bg-bgPrimary p-0.5"
    >
      <button
        type="button"
        onClick={decrease}
        disabled={scale <= MIN_READING_SCALE}
        aria-label="Decrease text size"
        className={`${sizeButton} text-xs font-semibold`}
      >
        A−
      </button>
      <button
        type="button"
        onClick={reset}
        aria-label="Reset text size"
        title="Reset text size"
        className={`${sizeButton} w-11 text-xs tabular-nums text-textSecondary`}
      >
        {Math.round(scale * 100)}%
      </button>
      <button
        type="button"
        onClick={increase}
        disabled={scale >= MAX_READING_SCALE}
        aria-label="Increase text size"
        className={`${sizeButton} text-base font-semibold`}
      >
        A+
      </button>
    </div>
  );
}

export default FontSizeControl;
