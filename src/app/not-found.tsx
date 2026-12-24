import { SanctuaryStateBackdrop } from "@/shared/components/sanctuaryStateBackdrop";

export default function NotFound() {
  return (
    <SanctuaryStateBackdrop
      code="404"
      title="Sala perdida en la penumbra"
      subtitle="El corredor o la obra que buscas no figura en las salas abiertas de TENEBRAE. Puedes regresar al santuario o recorrer la colección permanente."
      backgroundImage="/images/artworks/nocturne-abyss-stairway.jpg"
      primaryHref="/es"
      primaryLabel="Regresar a TENEBRAE"
      secondaryHref="/es/archive"
      secondaryLabel="Recorrer la colección"
    />
  );
}
