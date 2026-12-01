"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";

import { Button } from "@/components/layout/button";
import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import { addDays, range, toISODate, validateStay } from "@/lib/booking";
import { submitEnquiry } from "@/lib/enquiry";
import { bookingContent, type BookingContent } from "@/lib/home";
import { animationDelay, introTimings } from "@/lib/intro";
import { cn } from "@/lib/utils/cn";

/*
 * Enquiry card that overlaps the bottom of the hero. Validates the stay
 * locally, sends it via `submitEnquiry`, then shows a confirmation that
 * hides itself after `successDurationMs`.
 */

// Never below 16px (text-base): iOS Safari zooms the page when a smaller field is focused.
const fieldClass =
  "w-full min-w-0 appearance-none rounded-none border-0 border-b border-forest/20 bg-transparent pb-2 pt-1 font-display text-base text-forest outline-none transition-colors duration-500 focus:border-gold sm:text-lg md:text-xl";

// iOS Safari centres a date input's value and collapses the field to zero height
// while it is empty; keep it left-aligned and one line tall like the other fields.
const dateFieldClass = cn(
  fieldClass,
  "min-h-[calc(1lh+0.75rem)] [&::-webkit-date-and-time-value]:min-h-[1lh] [&::-webkit-date-and-time-value]:text-left",
);

// Today's date, read only in the browser. The server snapshot is "" so no date is
// baked into the static HTML (and Cache Components never sees `new Date()`).
const noSubscribe = () => () => {};
const getToday = () => toISODate(new Date());
const getServerToday = () => "";

type Message = { tone: "error" | "ok"; text: string };

type BookingSectionProps = {
  content?: BookingContent;
};

export function BookingSection({ content = bookingContent }: BookingSectionProps) {
  const { title, labels, units, maxGuests, maxRooms, submit, errors, success, successDurationMs } = content;

  const today = useSyncExternalStore(noSubscribe, getToday, getServerToday);
  const [checkInValue, setCheckIn] = useState("");
  const [checkOutValue, setCheckOut] = useState("");
  const [guests, setGuests] = useState(content.defaultGuests);
  const [rooms, setRooms] = useState(content.defaultRooms);
  const [message, setMessage] = useState<Message | null>(null);
  const [sending, setSending] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Never fire the hide timer after unmount.
  useEffect(() => () => clearTimeout(hideTimer.current), []);

  // Untouched dates default to tonight -> tomorrow, following check-in.
  const checkIn = checkInValue || today;
  const checkOut = checkOutValue || (checkIn ? addDays(checkIn, 1) : "");

  const plural = (count: number, [one, many]: [string, string]) => `${count} ${count === 1 ? one : many}`;

  const showMessage = (next: Message | null) => {
    clearTimeout(hideTimer.current);
    setMessage(next);
    if (next?.tone === "ok") hideTimer.current = setTimeout(() => setMessage(null), successDurationMs);
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;

    const result = validateStay({ checkIn, checkOut, guests, rooms });
    if (!result.ok) {
      showMessage({ tone: "error", text: errors[result.error] });
      return;
    }

    setSending(true);
    showMessage(null);
    try {
      await submitEnquiry({ checkIn, checkOut, guests, rooms, nights: result.nights });
      // Back to a fresh form so the same stay isn't sent twice by accident.
      setCheckIn("");
      setCheckOut("");
      setGuests(content.defaultGuests);
      setRooms(content.defaultRooms);
      showMessage({ tone: "ok", text: success });
    } catch {
      showMessage({ tone: "error", text: errors["send-failed"] });
    } finally {
      setSending(false);
    }
  };

  const clearMessage = () => showMessage(null);

  return (
    <section aria-label={title} className="relative z-20 -mt-24 md:-mt-20">
      <ResponsivePageContainer>
        <form
          onSubmit={onSubmit}
          noValidate
          aria-label={title}
          className="grid animate-rise grid-cols-2 gap-x-5 gap-y-6 bg-ivory p-5 shadow-float sm:gap-x-6 sm:p-6 md:p-8 lg:grid-cols-[1fr_1fr_0.7fr_0.7fr_auto] lg:items-end lg:gap-x-10"
          style={animationDelay(introTimings.booking)}
        >
          <Field label={labels.checkIn} className="col-span-2 sm:col-span-1">
            <input
              type="date"
              required
              min={today || undefined}
              value={checkIn}
              onChange={(event) => {
                setCheckIn(event.target.value);
                clearMessage();
              }}
              className={dateFieldClass}
            />
          </Field>

          <Field label={labels.checkOut} className="col-span-2 sm:col-span-1">
            <input
              type="date"
              required
              min={checkIn || undefined}
              value={checkOut}
              onChange={(event) => {
                setCheckOut(event.target.value);
                clearMessage();
              }}
              className={dateFieldClass}
            />
          </Field>

          <Field label={labels.guests}>
            <Select
              value={guests}
              options={range(maxGuests)}
              format={(n) => plural(n, units.guest)}
              onChange={(value) => {
                setGuests(value);
                clearMessage();
              }}
            />
          </Field>

          <Field label={labels.rooms}>
            <Select
              value={rooms}
              options={range(maxRooms)}
              format={(n) => plural(n, units.room)}
              onChange={(value) => {
                setRooms(value);
                clearMessage();
              }}
            />
          </Field>

          <Button
            type="submit"
            variant="forest"
            size="lg"
            disabled={sending}
            aria-busy={sending}
            className="col-span-2 lg:col-span-1"
          >
            {sending ? submit.pendingLabel : submit.label}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
              className="transition-transform duration-500 group-hover/button:translate-x-1"
            >
              <path d="M4 12h16m0 0l-6-6m6 6l-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Button>

          <p
            role="status"
            aria-live="polite"
            className={cn(
              "col-span-2 -mt-2 text-sm empty:hidden lg:col-span-5",
              message?.tone === "error" ? "text-destructive" : "text-emerald",
            )}
          >
            {message?.text}
          </p>
        </form>
      </ResponsivePageContainer>
      {/* No bottom spacer: the page places a <Spacer /> after this section. */}
    </section>
  );
}

function Field({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <label className={cn("flex min-w-0 flex-col gap-2", className)}>
      <span className="eyebrow text-2xs text-moss">{label}</span>
      {children}
    </label>
  );
}

function Select({
  value,
  options,
  format,
  onChange,
}: {
  value: number;
  options: number[];
  format: (value: number) => string;
  onChange: (value: number) => void;
}) {
  return (
    <span className="relative block">
      <select
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className={cn(fieldClass, "cursor-pointer pr-6")}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {format(option)}
          </option>
        ))}
      </select>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2 text-moss"
      >
        <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
