'use client';

import { motion } from 'framer-motion';
import { Experience } from '@/types';
import { SITE_CONFIG } from '@/constants';
import { calculateDuration } from '@/lib/utils';

// Placeholder for a current role that has no responsibilities written yet.
// Styled as an airport boarding pass: Samsung (SEA) -> DFW.

interface BoardingPassProps {
  experience: Experience;
}

const ORIGIN_CODE = 'SEA'; // Samsung Electronics America
const ORIGIN_LABEL = 'Project Manager / Data Analyst';
const FLIGHT = 'JK2026'; // initials + year started
const SEAT = '1A';
const TRAVEL_CLASS = 'First';

// Fixed bar widths so the barcode looks the same on server and client.
const BARCODE = [
  2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 4, 1, 1, 2, 3, 1, 2, 1, 1,
  4, 2, 1, 3, 1, 2,
];

function shortDate(date: Date) {
  return date
    .toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    .toUpperCase();
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </p>
      <div className="mt-1 text-sm font-semibold">{children}</div>
    </div>
  );
}

export function BoardingPass({ experience }: BoardingPassProps) {
  const start = experience.duration.start;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="overflow-hidden rounded-xl border border-primary/20 bg-gradient-to-br from-primary/15 via-secondary/40 to-secondary/20"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-primary/10 px-5 py-3">
        <span className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground">
          Boarding Pass
        </span>
        <span className="text-sm font-bold tracking-wider">✈ DFW AIRPORT</span>
      </div>

      {/* Route */}
      <div className="flex items-center gap-3 px-5 pt-5">
        <div className="min-w-0">
          <p className="text-4xl font-black tracking-tight">{ORIGIN_CODE}</p>
          <p className="text-xs leading-snug text-muted-foreground">
            {ORIGIN_LABEL}
          </p>
        </div>
        <div className="relative flex flex-1 items-center">
          <div className="w-full border-t-2 border-dashed border-primary/30" />
          <motion.span
            className="absolute left-1/2 -translate-x-1/2 text-xl"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            ✈️
          </motion.span>
        </div>
        <div className="min-w-0 text-right">
          <p className="text-4xl font-black tracking-tight text-primary">DFW</p>
          <p className="text-xs leading-snug text-muted-foreground">
            {experience.role}
          </p>
        </div>
      </div>

      {/* Details */}
      <div className="grid grid-cols-3 gap-4 px-5 py-5">
        <Field label="Passenger">{SITE_CONFIG.name}</Field>
        <Field label="Boarded">{shortDate(start)}</Field>
        <Field label="Flight">{FLIGHT}</Field>
        <Field label="Seat">{SEAT}</Field>
        <Field label="Class">{TRAVEL_CLASS}</Field>
        <Field label="Status">
          <span className="inline-flex items-center gap-1.5 text-green-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            In Flight
          </span>
        </Field>
      </div>

      {/* Tear line + stub */}
      <div className="border-t-2 border-dashed border-primary/20" />
      <div className="flex items-center justify-between gap-4 px-5 py-4">
        <div
          className="flex h-10 items-stretch gap-[2px] opacity-80"
          aria-hidden="true"
        >
          {BARCODE.map((width, i) => (
            <span key={i} className="bg-foreground" style={{ width }} />
          ))}
        </div>
        <div className="text-right">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Flight Time
          </p>
          <p className="text-sm font-semibold">
            {calculateDuration(start, 'present')}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
