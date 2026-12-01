"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";

import { Tilt3D, Tilt3DLayer } from "@/components/common/tilt-3d";
import { ImageNumber } from "@/components/common/image-number";
import { cn } from "@/lib/utils/cn";

import { BookingWidget, type BookingWidgetContent } from "./booking-widget";

type Room = {
  name: string;
  text: string;
  image: { src: string; alt: string; position?: string };
};

type RoomShowcaseProps = {
  rooms: readonly Room[];
  includesTitle: string;
  includes: readonly string[];
  booking: BookingWidgetContent;
};

const EASE = "ease-[cubic-bezier(0.65,0,0.25,1)]";

/*
 * Room selector beside a photo stage, then the booking bar.
 *
 * - Left: the room types as tabs on one grid (number | name, description under the
 *   name). Hover, click or arrow keys select one; the active tab gets a white panel and
 *   a gold bar down its edge.
 * - Right: every room's photo stacked in one stage that stretches to the tabs' height on
 *   desktop. The selected photo is revealed with a curtain wipe (clip-path) while it
 *   settles from a slight zoom; the previous photo stays underneath until the wipe ends.
 *   The stage tilts gently toward the mouse (Tilt3D) and a glass label floats forward.
 *
 * Every room's name, text and photo are server-rendered (hidden photos stay in the DOM),
 * so search engines see everything. Reduced motion: photos simply cross-fade.
 */
export function RoomShowcase({ rooms, includesTitle, includes, booking }: RoomShowcaseProps) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number, focus = false) => {
    const next = (index + rooms.length) % rooms.length;
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  // Tabs pattern: arrows move between tabs, Home/End jump to the ends.
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: rooms.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    select(keys[event.key]!, true);
  };

  const current = rooms[active]!;

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch lg:gap-12 xl:gap-16">
        {/* Photo stage (first on mobile; matches the tabs' height on desktop) */}
        <div className="lg:order-2">
          <Tilt3D max={4} perspective={1400} className="h-full" innerClassName="h-full">
            {/* Gold frame set back behind the stage */}
            <Tilt3DLayer
              depth={-40}
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-[1.5rem] border border-gold/50 sm:translate-x-4 sm:translate-y-4"
            />

            <div
              id="room-photo"
              role="tabpanel"
              aria-labelledby={`room-tab-${active}`}
              className="relative aspect-4/3 overflow-hidden rounded-[1.5rem] bg-forest-deep shadow-[0_2px_6px_-2px_oklch(0.2_0.03_172/0.2),0_34px_60px_-34px_oklch(0.2_0.03_172/0.6)] sm:aspect-16/10 lg:aspect-auto lg:h-full lg:min-h-80"
            >
              {rooms.map((room, index) => {
                const isActive = index === active;
                return (
                  <div
                    key={room.name}
                    aria-hidden={!isActive}
                    className={cn(
                      `absolute inset-0 overflow-hidden duration-1000 ${EASE}`,
                      "motion-reduce:transition-opacity! motion-reduce:duration-500 motion-reduce:[clip-path:none]!",
                      isActive
                        ? // Solid curtain: only the clip animates in (opacity is instant).
                          "z-10 opacity-100 transition-[clip-path] [clip-path:inset(0_0_0_0)]"
                        : // Stays visible underneath until the new photo's wipe has finished.
                          "pointer-events-none z-0 opacity-0 transition-[clip-path,opacity] delay-1000 [clip-path:inset(0_0_0_100%)]",
                    )}
                  >
                    <div
                      className={cn(
                        `absolute inset-0 transition-[scale] duration-1400 ${EASE} motion-reduce:scale-100!`,
                        isActive ? "scale-100" : "scale-110 delay-1000",
                      )}
                    >
                      <Image
                        src={room.image.src}
                        alt={room.image.alt}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        quality={90}
                        loading="lazy"
                        className="object-cover"
                        style={room.image.position ? { objectPosition: room.image.position } : undefined}
                      />
                    </div>
                    <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-ink/50 via-transparent to-transparent" />
                    {/* FACILITIES-1 is the banner, so rooms start at 2. */}
                    <ImageNumber page="facilities" n={2 + index} className="left-3 top-3" />

                  </div>
                );
              })}
            </div>

            {/* Floating glass label with the selected room */}
            <Tilt3DLayer
              depth={50}
              className="absolute bottom-4 left-4 z-20 flex items-center gap-3 rounded-full border border-white/30 bg-ink/35 py-1.5 pl-1.5 pr-4 text-snow shadow-float backdrop-blur-md sm:bottom-5 sm:left-5"
            >
              <span className="flex size-7 items-center justify-center rounded-full bg-gold font-display text-xs text-ink">
                {String(active + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-base">{current.name}</span>
            </Tilt3DLayer>
          </Tilt3D>
        </div>

        {/* Room tabs */}
        <div className="flex flex-col lg:order-1">
          <ul role="tablist" aria-label="Room types" aria-orientation="vertical" className="space-y-1.5">
            {rooms.map((room, index) => {
              const selected = index === active;
              return (
                <li
                  key={room.name}
                  className={cn(
                    "group/tab relative grid grid-cols-[2rem_1fr] rounded-2xl px-5 py-3.5 transition-[background-color,box-shadow] duration-500",
                    selected ? "bg-snow shadow-soft" : "hover:bg-snow/60",
                  )}
                >
                  {/* Gold bar that grows down the active tab's edge */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      `absolute inset-y-3.5 left-0 w-0.75 origin-top rounded-full bg-gold transition-transform duration-700 ${EASE}`,
                      selected ? "scale-y-100" : "scale-y-0",
                    )}
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pt-1.5 font-display text-sm italic transition-colors duration-500",
                      selected ? "text-gold" : "text-muted-foreground/70",
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>
                      {/* The button covers the whole tab (after:inset-0), so the row is the target */}
                      <button
                        ref={(element) => {
                          tabRefs.current[index] = element;
                        }}
                        id={`room-tab-${index}`}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        aria-controls="room-photo"
                        tabIndex={selected ? 0 : -1}
                        onClick={() => select(index)}
                        onMouseEnter={() => select(index)}
                        onKeyDown={(event) => onKeyDown(event, index)}
                        className={cn(
                          "cursor-pointer text-left font-display text-xl leading-tight transition-colors duration-500 after:absolute after:inset-0 after:rounded-2xl md:text-[1.4rem]",
                          "focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-gold",
                          selected ? "text-forest" : "text-forest/60 group-hover/tab:text-forest/85",
                        )}
                      >
                        {room.name}
                      </button>
                    </h3>
                    <p
                      className={cn(
                        "mt-1 text-sm leading-relaxed transition-colors duration-500",
                        selected ? "text-charcoal/75" : "text-muted-foreground/80",
                      )}
                    >
                      {room.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* In every room — flush with the tabs' left edge; each item has its own diamond */}
          <div className="mt-5 border-t border-gold/35 px-5 pt-4 lg:mt-auto">
            <p className="eyebrow text-3xs text-gold">{includesTitle}</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-charcoal/80">
              {includes.map((item) => (
                <li key={item} className="flex items-center gap-2 whitespace-nowrap">
                  <span aria-hidden="true" className="size-1.25 shrink-0 rotate-45 bg-gold/70" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <BookingWidget content={booking} room={current.name} className="mt-8" />
    </>
  );
}
