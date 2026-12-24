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
}

const paletteChoices = ["#8F2222", "#C8A45D", "#4F6A5C", "#33475B", "#6B4E3D"];

export function CreateBoardForm({
  locale,
  dict,
  creating,
  onCreate,
}: CreateBoardFormProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [accentColor, setAccentColor] = useState(paletteChoices[0]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (name.trim().length < 2) return;
    const ok = await onCreate(name.trim(), description.trim(), accentColor, locale);
    if (ok) {
      setName("");
      setDescription("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-surface p-6"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
        {dict.createBoard}
      </p>

      <div className="mt-4 grid gap-4 md:grid-cols-12">
        <div className="md:col-span-5">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={dict.boardNamePlaceholder}
            required
            minLength={2}
            maxLength={60}
            className="h-11 w-full rounded-xl border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted focus:border-gold focus:outline-none"
          />
        </div>
        <div className="md:col-span-5">
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={dict.boardDescPlaceholder}
            maxLength={180}
            className="h-11 w-full rounded-xl border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted focus:border-gold focus:outline-none"
          />
        </div>
        <div className="flex items-center justify-between gap-3 md:col-span-2 md:justify-end">
          <div className="flex items-center gap-1.5">
            {paletteChoices.map((hex) => (
              <button
                key={hex}
                type="button"
                onClick={() => setAccentColor(hex)}
                aria-label={`Accent ${hex}`}
                style={{ backgroundColor: hex }}
                className={`h-5 w-5 rounded-full border transition-transform ${
                  accentColor === hex
                    ? "scale-125 border-foreground ring-2 ring-gold/50"
                    : "border-border opacity-75 hover:opacity-100"
                }`}
              />
            ))}
          </div>
          <EditorialButton
            type="submit"
            disabled={creating || name.trim().length < 2}
            size="md"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{dict.saveBoard}</span>
          </EditorialButton>
        </div>
      </div>
    </form>
  );
}
