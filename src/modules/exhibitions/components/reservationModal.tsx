"use client";

import { useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import { EditorialAlert } from "@/shared/components/editorialAlert";
import { EditorialButton } from "@/shared/components/editorialButton";
import { useToastStore } from "@/shared/store/useToastStore";
import { submitReservationApi } from "../services/reservationsApi";
import { useBookingStore } from "../store/useBookingStore";
import { VintageTicketPass } from "./vintageTicketPass";

interface ReservationModalProps {
  locale: Locale;
  dict: Dictionary["exhibitions"];
  onBooked: (exhibitionSlug: string, guests: number) => void;
}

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
  const [timeSlot, setTimeSlot] = useState<"11:00" | "14:00" | "17:00" | "19:30">("17:00");
  const [guests, setGuests] = useState(1);
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!activeExhibition) return null;

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!acceptPrivacy) return;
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
    <div
      role="dialog"
      aria-modal="true"
      aria-label={dict.modalTitle}
      onClick={closeModal}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-obsidian/80 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-gold/35 bg-surface p-6 shadow-2xl"
      >
        <button
          type="button"
          onClick={closeModal}
          aria-label={dict.closeModal}
          className="absolute right-4 top-4 rounded-full border border-border p-1.5 text-muted transition-colors hover:border-gold hover:text-foreground"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {issuedTicket ? (
          <VintageTicketPass
            ticket={issuedTicket}
            dict={dict}
            onClose={closeModal}
          />
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                {activeExhibition.code} · {activeExhibition.galleryHall}
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-foreground">
                {activeExhibition.title}
              </h3>
            </div>

            <EditorialAlert variant="info">{dict.modalNotice}</EditorialAlert>

            {errorMsg && (
              <EditorialAlert variant="error">{errorMsg}</EditorialAlert>
            )}

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-muted">
                {dict.visitorName}
              </label>
              <input
                type="text"
                required
                minLength={2}
                value={visitorName}
                onChange={(e) => setVisitorName(e.target.value)}
                placeholder={dict.visitorNamePlaceholder}
                className="mt-1.5 h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-muted">
                {dict.visitorEmail}
              </label>
              <input
                type="email"
                required
                value={visitorEmail}
                onChange={(e) => setVisitorEmail(e.target.value)}
                placeholder={dict.visitorEmailPlaceholder}
                className="mt-1.5 h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground focus:border-gold focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-1">
                <label className="block font-mono text-[10px] uppercase tracking-wider text-muted">
                  {dict.visitDate}
                </label>
                <input
                  type="date"
                  required
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-xl border border-border bg-background px-2.5 font-mono text-xs text-foreground focus:border-gold focus:outline-none"
                />
              </div>
              <div className="col-span-1">
                <label className="block font-mono text-[10px] uppercase tracking-wider text-muted">
                  {dict.timeSlot}
                </label>
                <select
                  value={timeSlot}
                  onChange={(e) =>
                    setTimeSlot(
                      e.target.value as "11:00" | "14:00" | "17:00" | "19:30",
                    )
                  }
                  className="mt-1.5 h-10 w-full rounded-xl border border-border bg-background px-2.5 font-mono text-xs text-foreground focus:border-gold focus:outline-none"
                >
                  <option value="11:00">11:00</option>
                  <option value="14:00">14:00</option>
                  <option value="17:00">17:00</option>
                  <option value="19:30">19:30</option>
                </select>
              </div>
              <div className="col-span-1">
                <label className="block font-mono text-[10px] uppercase tracking-wider text-muted">
                  {dict.guests}
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="mt-1.5 h-10 w-full rounded-xl border border-border bg-background px-2.5 font-mono text-xs text-foreground focus:border-gold focus:outline-none"
                >
                  {[1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <label className="flex items-start gap-2.5 pt-1 text-xs leading-relaxed text-muted">
              <input
                type="checkbox"
                checked={acceptPrivacy}
                onChange={(e) => setAcceptPrivacy(e.target.checked)}
                required
                className="mt-0.5 h-4 w-4 rounded border-border accent-crimson"
              />
              <span>
                {dict.privacyAcceptPrefix}
                <Link
                  href={`/${locale}/legal/privacy`}
                  className="font-semibold text-gold underline"
                >
                  {dict.privacyLink}
                </Link>
                {dict.privacyAcceptSuffix}
              </span>
            </label>

            <div className="flex justify-end gap-2.5 pt-2">
              <EditorialButton
                type="button"
                variant="outline"
                size="sm"
                onClick={closeModal}
              >
                {dict.closeModal}
              </EditorialButton>
              <EditorialButton
                type="submit"
                size="sm"
                disabled={submitting || !acceptPrivacy}
              >
                {submitting ? dict.submitting : dict.submitBooking}
              </EditorialButton>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
