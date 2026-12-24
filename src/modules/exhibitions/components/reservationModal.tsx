"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Minus, Plus, X } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import { useToastStore } from "@/shared/store/useToastStore";
import { submitReservationApi } from "../services/reservationsApi";
import { useBookingStore } from "../store/useBookingStore";
import { VintageTicketPass } from "./vintageTicketPass";

interface ReservationModalProps {
  locale: Locale;
  dict: Dictionary["exhibitions"];
  onBooked: (exhibitionSlug: string, guests: number) => void;
}

const timeSlots: Array<{
  value: "11:00" | "14:00" | "17:00" | "19:30";
  labelEs: string;
  labelEn: string;
}> = [
  { value: "11:00", labelEs: "Mañana", labelEn: "Morning" },
  { value: "14:00", labelEs: "Tarde", labelEn: "Afternoon" },
  { value: "17:00", labelEs: "Crepúsculo", labelEn: "Dusk" },
  { value: "19:30", labelEs: "Velada", labelEn: "Nocturne" },
];

export function ReservationModal({
  locale,
  dict,
  onBooked,
}: ReservationModalProps) {
  const { activeExhibition, issuedTicket, setIssuedTicket, closeModal } =
    useBookingStore();
  const pushToast = useToastStore((s) => s.pushToast);

  const [visitorName, setVisitorName] = useState("");
  const [visitorEmail, setVisitorEmail] = useState("");
  const [visitDate, setVisitDate] = useState("2027-02-14");
  const [timeSlot, setTimeSlot] = useState<
    "11:00" | "14:00" | "17:00" | "19:30"
  >("17:00");
  const [guests, setGuests] = useState(1);
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isEs = locale === "es";

  useEffect(() => {
    if (!activeExhibition) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeExhibition, closeModal]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!activeExhibition || !acceptPrivacy) return;
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await submitReservationApi({
        exhibitionSlug: activeExhibition.slug,
        visitorName,
        visitorEmail,
        visitDate,
        timeSlot,
        guests,
        acceptPrivacy: true,
        locale,
        website: "",
      });
      setIssuedTicket(res.data.ticket);
      onBooked(activeExhibition.slug, guests);
      pushToast({
        variant: "success",
        title: dict.ticketIssuedTitle,
        description: res.data.ticket.ticketCode,
      });
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Could not issue pass right now.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {activeExhibition && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-label={dict.modalTitle}
          onClick={closeModal}
          className="fixed inset-0 z-[75] flex bg-[#050505]/92 backdrop-blur-md"
        >
          {/* LEFT EXHIBITION ARTWORK WING (Desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onClick={closeModal}
            className="relative hidden flex-1 cursor-pointer items-center justify-center overflow-hidden bg-[#050505] p-12 lg:flex xl:p-16"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative h-full w-full max-w-3xl cursor-default"
            >
              <Image
                src={activeExhibition.coverImagePath}
                alt={activeExhibition.title}
                fill
                unoptimized
                sizes="52vw"
                className="object-contain object-center drop-shadow-[0_36px_80px_rgba(0,0,0,0.92)]"
              />
              <div className="pointer-events-none absolute bottom-0 left-0 right-0 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.26em] text-[#f3ede4]/50">
                <span>{activeExhibition.galleryHall}</span>
                <span>{activeExhibition.dateRange}</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT OBSIDIAN EDITORIAL RESERVATION DRAWER */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-full w-full flex-col border-l border-border/70 bg-background shadow-[0_0_90px_rgba(0,0,0,0.9)] lg:w-[540px] xl:w-[580px]"
          >
            <header className="flex items-center justify-between border-b border-border/60 px-7 py-5 sm:px-10">
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-gold">
                {activeExhibition.code} · {activeExhibition.dateRange}
              </span>
              <button
                type="button"
                onClick={closeModal}
                aria-label={dict.closeModal}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-muted transition-colors hover:text-foreground"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-7 py-9 sm:px-10 sm:py-10">
              {issuedTicket ? (
                <VintageTicketPass
                  ticket={issuedTicket}
                  dict={dict}
                  onClose={closeModal}
                />
              ) : (
                <form onSubmit={handleSubmit} className="space-y-7">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
                      {activeExhibition.galleryHall}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-normal leading-tight text-foreground sm:text-4xl">
                      {activeExhibition.title}
                    </h3>
                  </div>

                  {errorMsg && (
                    <p className="border-l-2 border-crimson pl-3 text-xs text-crimson">
                      {errorMsg}
                    </p>
                  )}

                  <div className="space-y-6 pt-1">
                    {/* Visitor Name & Email */}
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
                        {dict.visitorName}
                      </label>
                      <input
                        type="text"
                        required
                        minLength={2}
                        value={visitorName}
                        onChange={(e) => setVisitorName(e.target.value)}
                        placeholder={dict.visitorNamePlaceholder}
                        className="mt-2 h-11 w-full border-b border-border/80 bg-transparent px-0 text-base text-foreground placeholder:text-muted/55 transition-colors focus:border-gold focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
                        {dict.visitorEmail}
                      </label>
                      <input
                        type="email"
                        required
                        value={visitorEmail}
                        onChange={(e) => setVisitorEmail(e.target.value)}
                        placeholder={dict.visitorEmailPlaceholder}
                        className="mt-2 h-11 w-full border-b border-border/80 bg-transparent px-0 text-base text-foreground placeholder:text-muted/55 transition-colors focus:border-gold focus:outline-none"
                      />
                    </div>

                    {/* Bespoke Tactile Time-Slot Tiles (Zero Native Select Dropdown!) */}
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
                        {dict.timeSlot}
                      </span>
                      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        {timeSlots.map((slot) => {
                          const active = timeSlot === slot.value;
                          return (
                            <button
                              key={slot.value}
                              type="button"
                              onClick={() => setTimeSlot(slot.value)}
                              className={`relative flex cursor-pointer flex-col items-start px-3.5 py-3 text-left transition-colors focus:outline-none ${
                                active
                                  ? "text-foreground"
                                  : "bg-surface/55 text-muted hover:bg-surface-elevated/60 hover:text-foreground"
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="booking-time-slot"
                                  transition={{
                                    type: "spring",
                                    stiffness: 340,
                                    damping: 32,
                                  }}
                                  className="absolute inset-0 border border-gold/70 bg-gold/10"
                                />
                              )}
                              <span className="relative z-10 font-mono text-xs tracking-[0.14em]">
                                {slot.value}
                              </span>
                              <span className="relative z-10 mt-0.5 font-display text-xs italic text-gold/85">
                                {isEs ? slot.labelEs : slot.labelEn}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Date + Sculptural Guest Stepper */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label className="block font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                          {dict.visitDate}
                        </label>
                        <input
                          type="date"
                          required
                          value={visitDate}
                          onChange={(e) => setVisitDate(e.target.value)}
                          className="mt-2.5 h-11 w-full border-b border-border/80 bg-transparent font-mono text-xs tracking-[0.12em] text-foreground transition-colors focus:border-gold focus:outline-none"
                        />
                      </div>

                      <div>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                          {dict.guests}
                        </span>
                        <div className="mt-2.5 flex h-11 items-center justify-between border-b border-border/80">
                          <button
                            type="button"
                            onClick={() => setGuests((g) => Math.max(1, g - 1))}
                            disabled={guests <= 1}
                            aria-label="Decrease guests"
                            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-muted transition-colors hover:text-gold disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>

                          <span className="font-display text-2xl font-normal text-foreground">
                            0{guests}
                          </span>

                          <button
                            type="button"
                            onClick={() => setGuests((g) => Math.min(4, g + 1))}
                            disabled={guests >= 4}
                            aria-label="Increase guests"
                            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-muted transition-colors hover:text-gold disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bespoke Gold Checkbox */}
                  <label className="flex cursor-pointer items-start gap-3.5 pt-2 text-xs leading-relaxed text-muted">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={acceptPrivacy}
                      onClick={() => setAcceptPrivacy((prev) => !prev)}
                      className={`mt-0.5 inline-flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center border transition-colors ${
                        acceptPrivacy
                          ? "border-gold bg-gold text-obsidian"
                          : "border-border bg-transparent hover:border-gold/70"
                      }`}
                    >
                      {acceptPrivacy && (
                        <Check className="h-3 w-3" aria-hidden="true" />
                      )}
                    </button>
                    <span>
                      {dict.privacyAcceptPrefix}
                      <Link
                        href={`/${locale}/legal/privacy`}
                        className="text-foreground underline decoration-gold/60 underline-offset-4 hover:text-gold"
                      >
                        {dict.privacyLink}
                      </Link>
                      {dict.privacyAcceptSuffix}
                    </span>
                  </label>

                  <p className="text-[11px] leading-relaxed text-muted/75">
                    {dict.modalNotice}
                  </p>

                  <div className="flex items-center justify-between border-t border-border/60 pt-6">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="cursor-pointer font-mono text-[10.5px] uppercase tracking-[0.22em] text-muted transition-colors hover:text-foreground"
                    >
                      {dict.closeModal}
                    </button>
                    <button
                      type="submit"
                      disabled={submitting || !acceptPrivacy}
                      className="cursor-pointer border border-gold/65 bg-gold/10 px-6 py-3 font-mono text-[10.5px] uppercase tracking-[0.24em] text-foreground transition-all hover:border-gold hover:bg-gold hover:text-obsidian disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {submitting ? dict.submitting : dict.submitBooking}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
