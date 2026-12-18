'use client';

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import {
  dayParts,
  describeDay,
  levelScale,
  monthLabels,
  placeDays,
  toDays,
  type ContributionData,
} from '@/lib/contributions';

const PROFILE_URL = 'https://github.com/swz22';
const COMPACT_BELOW_PX = 480;
const COMPACT_WEEKS = 26;
const INTERACTIVE_URL = 'https://swz22.github.io/swz22/';

const LEVEL_CLASSES = [
  'bg-secondary',
  'bg-green-900',
  'bg-green-700',
  'bg-green-500',
  'bg-green-400',
];
// Account colors, in the same order as the data (personal first, then work).
const ACCOUNT_CLASSES = [
  'bg-blue-500',
  'bg-orange-500',
  'bg-teal-500',
  'bg-amber-500',
];

type State =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; data: ContributionData };

export function GitHubGraph() {
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;
    fetch('/api/github/contributions')
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then(
        (data: ContributionData) =>
          !cancelled && setState({ status: 'ready', data })
      )
      .catch(() => !cancelled && setState({ status: 'error' }));
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="text-base font-semibold sm:text-lg">
          GitHub Contributions
        </h3>
        {state.status === 'ready' && (
          <span className="text-xs text-muted-foreground sm:text-sm">
            {state.data.accounts
              .reduce((sum, a) => sum + a.total, 0)
              .toLocaleString()}{' '}
            in the last 12 months
          </span>
        )}
      </div>

      {state.status === 'loading' && (
        <div className="h-[150px] animate-pulse rounded-lg bg-secondary/20" />
      )}

      {state.status === 'error' && (
        <div className="rounded-lg bg-secondary/10 p-6 text-center text-sm text-muted-foreground">
          Contribution data isn&apos;t available right now.{' '}
          <a
            href={PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-foreground"
          >
            See it on GitHub
          </a>
          .
        </div>
      )}

      {state.status === 'ready' && <Graph data={state.data} />}
    </div>
  );
}

function Graph({ data }: { data: ContributionData }) {
  const labels = data.accounts.map((a) => a.label);
  const { allPlaced, level } = useMemo(() => {
    const days = toDays(data);
    return {
      allPlaced: placeDays(days),
      level: levelScale(days.map((d) => d.total)),
    };
  }, [data]);

  // A full year in a phone-width card makes days too small to see or tap, so narrow cards
  // show the most recent 6 months at a usable size (shading still uses the whole year).
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width)
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const compact = width > 0 && width < COMPACT_BELOW_PX;

  const { placed, months, columns } = useMemo(() => {
    const totalColumns = allPlaced[allPlaced.length - 1].column + 1;
    const first = compact ? Math.max(0, totalColumns - COMPACT_WEEKS) : 0;
    const placed = allPlaced
      .filter((p) => p.column >= first)
      .map((p) => ({ ...p, column: p.column - first }));
    return {
      placed,
      months: monthLabels(placed),
      columns: totalColumns - first,
    };
  }, [allPlaced, compact]);

  // Detail line: the hovered, tapped or keyboard-selected day.
  const [active, setActive] = useState<number | null>(null);
  useEffect(() => setActive(null), [compact]);
  const gridRef = useRef<HTMLDivElement>(null);
  const total = data.accounts.reduce((sum, a) => sum + a.total, 0);

  const pick = (target: EventTarget) => {
    const index = (target as HTMLElement).dataset?.index;
    if (index !== undefined) setActive(Number(index));
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const move = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -7, ArrowRight: 7 }[
      e.key
    ];
    if (move === undefined) return;
    e.preventDefault();
    setActive((i) =>
      Math.max(0, Math.min(placed.length - 1, (i ?? placed.length - 1) + move))
    );
  };

  const columnStyle = {
    gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
  };

  return (
    <>
      <motion.div
        ref={wrapperRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="rounded-lg bg-secondary/10 p-2 sm:p-3"
      >
        {/* Month labels share the grid's columns so they sit above the right weeks. */}
        <div
          className="mb-1 grid gap-[2px] sm:gap-[3px]"
          style={columnStyle}
          aria-hidden
        >
          {months.map((m) => (
            <span
              key={`${m.name}-${m.column}`}
              className="whitespace-nowrap text-[10px] leading-none text-muted-foreground sm:text-xs"
              style={{ gridColumn: `${m.column + 1} / span 3` }}
            >
              {m.name}
            </span>
          ))}
        </div>

        <div
          ref={gridRef}
          role="grid"
          tabIndex={0}
          aria-label={`Daily contributions for the last ${compact ? '6' : '12'} months. Use the arrow keys to move between days.`}
          className="grid grid-rows-7 gap-[2px] rounded outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-[3px]"
          style={columnStyle}
          onPointerOver={(e) => pick(e.target)}
          // Select on touch-down (or mouse-down) so a tap shows its day immediately.
          onPointerDown={(e) => pick(e.target)}
          // A finger "leaves" right after every tap, so only a mouse leaving clears the detail.
          onPointerLeave={(e) =>
            e.pointerType === 'mouse' &&
            document.activeElement !== gridRef.current &&
            setActive(null)
          }
          // Keyboard focus starts on the most recent day; focus from a tap keeps the tapped day.
          onFocus={(e) =>
            e.currentTarget.matches(':focus-visible') &&
            setActive((i) => i ?? placed.length - 1)
          }
          onBlur={() => setActive(null)}
          onKeyDown={onKeyDown}
        >
          {placed.map(({ day, column, row }, i) => (
            <div
              key={day.date}
              data-index={i}
              data-date={day.date}
              className={cn(
                'aspect-square rounded-[2px]',
                LEVEL_CLASSES[level(day.total)],
                active === i && 'ring-1 ring-foreground'
              )}
              style={{ gridColumn: column + 1, gridRow: row + 1 }}
            />
          ))}
        </div>

        {/* Detail for the selected day: the count, then its split in the legend's style.
            Two lines of height are always reserved so the card doesn't jump on hover. */}
        <div
          className="mt-2 min-h-[2.25rem] space-y-1 text-xs text-muted-foreground"
          aria-live="polite"
        >
          <p>
            {active !== null
              ? describeDay(placed[active].day)
              : compact
                ? 'Last 6 months shown · tap a day for details'
                : 'Hover or tap a day for details'}
          </p>
          {active !== null && labels.length > 1 && (
            <p className="flex flex-wrap gap-x-3 gap-y-1">
              {dayParts(placed[active].day).map(({ count, account }) => (
                <span key={account} className="flex items-center gap-1.5">
                  <span
                    className={cn(
                      'h-2 w-2 rounded-sm',
                      ACCOUNT_CLASSES[account]
                    )}
                  />
                  <span className="font-medium text-foreground">
                    {count.toLocaleString()}
                  </span>
                  {labels[account]}
                </span>
              ))}
            </p>
          )}
        </div>
      </motion.div>

      {labels.length > 1 && (
        <div className="space-y-2">
          <div className="flex h-1.5 gap-[2px] overflow-hidden rounded-full">
            {data.accounts.map((a, i) =>
              a.total > 0 ? (
                <div
                  key={a.label}
                  className={cn('h-full', ACCOUNT_CLASSES[i])}
                  style={{ width: `${(a.total / total) * 100}%` }}
                />
              ) : null
            )}
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            {data.accounts.map((a, i) => (
              <span key={a.label} className="flex items-center gap-1.5">
                <span
                  className={cn('h-2 w-2 rounded-sm', ACCOUNT_CLASSES[i])}
                />
                {a.label}
                <span className="font-medium text-foreground">
                  {a.total.toLocaleString()}
                </span>
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <span>Less</span>
          <div className="flex gap-1">
            {LEVEL_CLASSES.map((c) => (
              <div key={c} className={cn('h-2.5 w-2.5 rounded-[2px]', c)} />
            ))}
          </div>
          <span>More</span>
        </div>
        <a
          href={INTERACTIVE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="underline-offset-4 hover:text-foreground hover:underline"
        >
          Interactive view →
        </a>
      </div>
    </>
  );
}
