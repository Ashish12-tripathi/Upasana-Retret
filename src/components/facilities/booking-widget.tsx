"use client";

import { useId, useState, useSyncExternalStore } from "react";

import { buttonClassName } from "@/components/layout/button";
import { cn } from "@/lib/utils/cn";

/** A 1…max dropdown; `unit` is the [singular, plural] word shown after the number. */
type SelectConfig = { label: string; unit: readonly [string, string]; max: number; initial: number };

export type BookingWidgetContent = {
  action: string;
  title: string;
  checkIn: string;
  checkOut: string;
  guests: SelectConfig;
  rooms: SelectConfig;
  submit: string;
};

type BookingWidgetProps = {
  content: BookingWidgetContent;
  /** Selected room type, sent along with the dates. */
  room?: string;
  className?: string;
};

/** yyyy-mm-dd in the visitor's local time zone (what <input type="date"> expects). */
function toDateValue(date: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

const noopSubscribe = () => () => {};
const getToday = () => toDateValue(new Date());
const getServerToday = () => undefined;

function addDays(value: string, days: number) {
  const [y, m, d] = value.split("-").map(Number);
  return toDateValue(new Date(y!, m! - 1, d! + days));
}

/*
 * "Plan your stay" bar: check-in, check-out, guests, rooms and a submit button.
 *
 * A plain GET form to the contact page, so it works without JavaScript; the values arrive
 * as ?room=…&checkIn=…&checkOut=…&guests=…&rooms=… With JavaScript, past dates are
 * blocked and check-out always stays after check-in.
 */
export function BookingWidget({ content, room, className }: BookingWidgetProps) {
  const id = useId();
  // Undefined on the server and during hydration, today's date after (no mismatch).
  const today = useSyncExternalStore(noopSubscribe, getToday, getServerToday);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const onCheckInChange = (value: string) => {
    setCheckIn(value);
    // Keep check-out at least one night after check-in.
    if (value && (!checkOut || checkOut <= value)) setCheckOut(addDays(value, 1));
  };

  return (
    <form
      action={content.action}
      method="get"
      aria-label={content.title}
      className={cn(
        "relative rounded-[1.75rem] bg-forest p-5 text-ivory shadow-[0_30px_60px_-30px_oklch(0.2_0.03_172/0.7)] sm:p-6 lg:px-8 lg:py-5",
        className,
      )}
    >
      {room && <input type="hidden" name="room" value={room} />}

      <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:gap-x-6 lg:grid-cols-[auto_1fr_1fr_auto_auto_auto] lg:items-end lg:gap-7">
        <div className="col-span-2 lg:col-span-1 lg:self-center lg:pr-2">
          <p className="font-display text-xl text-snow">{content.title}</p>
          {room && <p className="mt-0.5 text-xs text-ivory/60">{room}</p>}
        </div>

        <DateField
          id={`${id}-in`}
          name="checkIn"
          label={content.checkIn}
          value={checkIn}
          min={today}
          onChange={onCheckInChange}
        />
        <DateField
          id={`${id}-out`}
          name="checkOut"
          label={content.checkOut}
          value={checkOut}
          min={checkIn ? addDays(checkIn, 1) : today}
          onChange={setCheckOut}
        />

        <SelectField id={`${id}-guests`} name="guests" config={content.guests} />
        <SelectField id={`${id}-rooms`} name="rooms" config={content.rooms} />

        <button
          type="submit"
          className={buttonClassName({ variant: "gold", size: "lg", className: "col-span-2 w-full lg:col-span-1 lg:w-auto" })}
        >
          {content.submit}
        </button>
      </div>
    </form>
  );
}

const labelClass = "eyebrow block text-3xs text-gold";

function DateField({
  id,
  name,
  label,
  value,
  min,
  onChange,
}: {
  id: string;
  name: string;
  label: string;
  value: string;
  min?: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <input
        id={id}
        name={name}
        type="date"
        required
        value={value}
        min={min}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 h-11 w-full cursor-pointer rounded-none border-0 border-b border-white/25 bg-transparent px-0 text-base text-snow scheme-dark transition-colors duration-500 hover:border-gold/70 focus:border-gold focus:outline-none"
      />
    </div>
  );
}

function SelectField({ id, name, config }: { id: string; name: string; config: SelectConfig }) {
  const options = Array.from({ length: config.max }, (_, index) => index + 1);

  return (
    <div className="lg:min-w-36">
      <label htmlFor={id} className={labelClass}>
        {config.label}
      </label>
      <div className="relative mt-2">
        <select
          id={id}
          name={name}
          defaultValue={config.initial}
          className="h-11 w-full cursor-pointer appearance-none rounded-none border-0 border-b border-white/25 bg-transparent py-0 pl-0 pr-8 font-display text-xl text-snow transition-colors duration-500 hover:border-gold/70 focus:border-gold focus:outline-none"
        >
          {options.map((count) => (
            <option key={count} value={count} className="bg-forest font-sans text-base text-snow">
              {count} {count === 1 ? config.unit[0] : config.unit[1]}
            </option>
          ))}
        </select>
        {/* Chevron */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
          className="pointer-events-none absolute right-1 top-1/2 size-4 -translate-y-1/2 text-ivory/70"
        >
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
