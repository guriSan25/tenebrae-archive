"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { Locale } from "@/shared/i18n/config";
import type { Dictionary } from "@/shared/i18n/dictionaries";
import { EditorialButton } from "@/shared/components/editorialButton";

interface CreateBoardFormProps {
  locale: Locale;
  dict: Dictionary["atelier"];
  creating: boolean;
  onCreate: (
    name: string,
    description: string,
    accentColor: string,
    locale: Locale,
  ) => Promise<boolean>;
  onCreated?: () => void;
}

const paletteChoices = [
  { hex: "#9E2428", nameEs: "Carmesí", nameEn: "Crimson" },
  { hex: "#D2B068", nameEs: "Oro antiguo", nameEn: "Antique Gold" },
  { hex: "#6C8D7A", nameEs: "Pátina", nameEn: "Patina" },
  { hex: "#384B63", nameEs: "Índigo", nameEn: "Indigo" },
  { hex: "#6E5240", nameEs: "Sepia", nameEn: "Sepia" },
];

export function CreateBoardForm({
  locale,
  dict,
  creating,
  onCreate,
  onCreated,
}: CreateBoardFormProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [accentColor, setAccentColor] = useState(paletteChoices[1].hex);

  const isEs = locale === "es";

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (name.trim().length < 2) return;
    const ok = await onCreate(
      name.trim(),
      description.trim(),
      accentColor,
      locale,
    );
    if (ok) {
      setName("");
      setDescription("");
      onCreated?.();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-surface/75 p-6 sm:p-8">
      <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-gold">
        {dict.createBoard}
      </p>

      {/* Spacious 2-Column Inputs — Zero Overlapping */}
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={dict.boardNamePlaceholder}
          required
          minLength={2}
          maxLength={60}
          className="h-11 w-full border border-border/70 bg-background px-4 text-sm text-foreground placeholder:text-muted/75 focus:border-gold focus:outline-none"
        />
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder={dict.boardDescPlaceholder}
          maxLength={180}
          className="h-11 w-full border border-border/70 bg-background px-4 text-sm text-foreground placeholder:text-muted/75 focus:border-gold focus:outline-none"
        />
      </div>

      {/* Clean Bottom Row: Pigment Swatches + Single-Line Button */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 pt-1">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
            {isEs ? "Pigmento" : "Pigment"}
          </span>
          <div className="flex items-center gap-2.5">
            {paletteChoices.map((choice) => {
              const active = accentColor === choice.hex;
              return (
                <button
                  key={choice.hex}
                  type="button"
                  onClick={() => setAccentColor(choice.hex)}
                  title={isEs ? choice.nameEs : choice.nameEn}
                  aria-label={isEs ? choice.nameEs : choice.nameEn}
                  style={{ backgroundColor: choice.hex }}
                  className={`h-4 w-4 cursor-pointer rounded-full transition-all duration-300 ${
                    active
                      ? "scale-125 ring-2 ring-gold ring-offset-2 ring-offset-surface"
                      : "opacity-75 ring-1 ring-white/20 hover:scale-110 hover:opacity-100"
                  }`}
                />
              );
            })}
          </div>
        </div>

        <EditorialButton
          type="submit"
          disabled={creating || name.trim().length < 2}
          size="md"
          className="shrink-0 whitespace-nowrap"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{dict.saveBoard}</span>
        </EditorialButton>
      </div>
    </form>
  );
}
