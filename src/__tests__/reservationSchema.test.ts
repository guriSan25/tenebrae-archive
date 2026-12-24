import { describe, expect, it } from "vitest";
import { generateTicketCode, reservationSchema } from "@/modules/exhibitions";

describe("exhibitions module — reservation schema & ticket codes", () => {
  it("accepts a valid reservation with privacy consent", () => {
    const result = reservationSchema.safeParse({
      exhibitionSlug: "anatomy-of-shadow",
      visitorName: "Grimaldi Solano",
      visitorEmail: "grimaldi@example.com",
      visitDate: "2027-02-14",
      timeSlot: "17:00",
      guests: 2,
      acceptPrivacy: true,
      locale: "es",
      website: "",
    });
    expect(result.success).toBe(true);
  });

  it("rejects missing privacy consent or filled honeypot field", () => {
    const withoutConsent = reservationSchema.safeParse({
      exhibitionSlug: "anatomy-of-shadow",
      visitorName: "Grimaldi Solano",
      visitorEmail: "grimaldi@example.com",
      visitDate: "2027-02-14",
      timeSlot: "17:00",
      guests: 1,
      acceptPrivacy: false,
      locale: "es",
    });
    expect(withoutConsent.success).toBe(false);

    const botAttempt = reservationSchema.safeParse({
      exhibitionSlug: "anatomy-of-shadow",
      visitorName: "Bot User",
      visitorEmail: "bot@example.com",
      visitDate: "2027-02-14",
      timeSlot: "17:00",
      guests: 1,
      acceptPrivacy: true,
      locale: "en",
      website: "https://spam.example",
    });
    expect(botAttempt.success).toBe(false);
  });

  it("generates structured vintage ticket codes", () => {
    const code = generateTicketCode("EXH-I");
    expect(code).toMatch(/^NOC-EXHI-[A-Z0-9]{4}$/);
  });
});
