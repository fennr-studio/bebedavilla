"use client";

import { useMemo, useState } from "react";
import { ROOM_DETAILS } from "@/lib/rooms";

const VALID_COUPONS: Record<string, string> = {
  SIESTA30: "30% off your stay",
  VILLA10: "10% off villas",
};

const inputClass =
  "w-full rounded-sm border border-transparent bg-[#EBE6DA] px-5 py-4 text-sm text-ink placeholder:text-muted focus:border-sage focus:outline-none";

const labelClass =
  "mb-2 block text-[11px] font-semibold uppercase tracking-widest2 text-ink";

export default function ReservationForm() {
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");
  const [room, setRoom] = useState(ROOM_DETAILS[0].name);
  const [coupon, setCoupon] = useState("");
  const [result, setResult] = useState<null | "ok" | "error">(null);

  const couponState = useMemo(() => {
    const code = coupon.trim().toUpperCase();
    if (!code) return null;
    return VALID_COUPONS[code] ? "valid" : "invalid";
  }, [coupon]);

  const nights = useMemo(() => {
    if (!arrival || !departure) return 0;
    const diff = new Date(departure).getTime() - new Date(arrival).getTime();
    return Math.max(Math.round(diff / 86400000), 0);
  }, [arrival, departure]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(arrival && departure && nights > 0 ? "ok" : "error");
  };

  return (
    <div className="grid gap-14 lg:grid-cols-[1fr_360px]">
      {/* Form */}
      <form onSubmit={submit} noValidate>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="arrival" className={labelClass}>
              Arrival
            </label>
            <input
              id="arrival"
              type="date"
              value={arrival}
              onChange={(e) => setArrival(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="departure" className={labelClass}>
              Departure
            </label>
            <input
              id="departure"
              type="date"
              value={departure}
              min={arrival || undefined}
              onChange={(e) => setDeparture(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="adults" className={labelClass}>
              Adults
            </label>
            <select
              id="adults"
              value={adults}
              onChange={(e) => setAdults(e.target.value)}
              className={inputClass}
            >
              {["1", "2", "3", "4", "5", "6"].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="children" className={labelClass}>
              Children
            </label>
            <select
              id="children"
              value={children}
              onChange={(e) => setChildren(e.target.value)}
              className={inputClass}
            >
              {["0", "1", "2", "3", "4"].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="room" className={labelClass}>
              Room type
            </label>
            <select
              id="room"
              value={room}
              onChange={(e) => setRoom(e.target.value)}
              className={inputClass}
            >
              {ROOM_DETAILS.map((r) => (
                <option key={r.slug} value={r.name}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="coupon" className={labelClass}>
              Coupon code
            </label>
            <input
              id="coupon"
              type="text"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              placeholder="e.g. SIESTA30"
              className={`${inputClass} uppercase`}
            />
            {couponState === "valid" && (
              <p className="mt-3 flex items-center gap-2 text-sm text-sage">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sage text-white">
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M1 4l2.5 2.5L9 1" />
                  </svg>
                </span>
                Your coupon code was successfully applied
              </p>
            )}
            {couponState === "invalid" && (
              <p className="mt-3 flex items-center gap-2 text-sm text-coral">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-coral text-white">
                  <svg width="9" height="9" viewBox="0 0 10 10" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M1 1l8 8M9 1L1 9" />
                  </svg>
                </span>
                We don&rsquo;t recognize that code &mdash; try SIESTA30
              </p>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="mt-12 inline-block bg-sage px-9 py-4 text-[11px] font-semibold uppercase tracking-widest2 text-cream transition-colors hover:bg-coral"
        >
          Check Availibility
        </button>

        {result === "ok" && (
          <p className="mt-6 max-w-md text-sm text-sage">
            Good news &mdash; {room} is available for your dates. Our
            reservations team will hold it for 24 hours; call 800 543 5465 to
            confirm.
          </p>
        )}
        {result === "error" && (
          <p className="mt-6 max-w-md text-sm text-coral">
            Please choose an arrival and departure date to check availability.
          </p>
        )}
      </form>

      {/* Summary sidebar */}
      <aside className="lg:border-l lg:border-ink/10 lg:pl-14">
        <h2 className="font-display text-2xl text-ink">Your stay</h2>
        <dl className="mt-6 space-y-4 text-sm">
          <div className="flex justify-between gap-6">
            <dt className="text-muted">Arrival</dt>
            <dd className="text-ink">{arrival || "—"}</dd>
          </div>
          <div className="flex justify-between gap-6">
            <dt className="text-muted">Departure</dt>
            <dd className="text-ink">{departure || "—"}</dd>
          </div>
          <div className="flex justify-between gap-6">
            <dt className="text-muted">Nights</dt>
            <dd className="text-ink">{nights || "—"}</dd>
          </div>
          <div className="flex justify-between gap-6">
            <dt className="text-muted">Guests</dt>
            <dd className="text-ink">
              {adults} adult{adults !== "1" && "s"}
              {children !== "0" && `, ${children} child${children !== "1" ? "ren" : ""}`}
            </dd>
          </div>
          <div className="flex justify-between gap-6">
            <dt className="text-muted">Room</dt>
            <dd className="text-right text-ink">{room}</dd>
          </div>
          {couponState === "valid" && (
            <div className="flex justify-between gap-6">
              <dt className="text-muted">Coupon</dt>
              <dd className="text-sage">
                {VALID_COUPONS[coupon.trim().toUpperCase()]}
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-12 border-t border-ink/10 pt-8 text-sm">
          <h3 className="font-display text-xl text-ink">Need a hand?</h3>
          <p className="mt-3 text-muted">
            Our reservations team is available every day, 7am&ndash;11pm.
          </p>
          <a href="tel:8005435465" className="mt-4 block text-ink hover:text-coral">
            800 543 5465
          </a>
        </div>
      </aside>
    </div>
  );
}
