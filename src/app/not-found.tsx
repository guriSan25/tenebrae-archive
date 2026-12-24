import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 text-center">
      <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-crimson">
        404 · ARCHIVE ENTRY NOT FOUND
      </span>
      <h1 className="mt-4 font-display text-4xl font-semibold text-foreground sm:text-5xl">
        Sala no encontrada
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        La obra o galería solicitada no existe en nuestro catálogo actual.
      </p>
      <Link
        href="/es"
        className="mt-8 inline-flex h-11 items-center gap-2 rounded-full border border-gold/50 bg-surface px-6 font-mono text-xs font-semibold text-gold transition-colors hover:border-crimson hover:bg-crimson hover:text-[#faf6ee]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Regresar a NOCTURNE</span>
      </Link>
    </div>
  );
}
