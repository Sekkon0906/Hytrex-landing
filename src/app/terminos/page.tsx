import type { Metadata } from "next";

import { ComingSoon } from "@/components/layout/ComingSoon";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: "Los términos y condiciones del servicio están en redacción. Escríbenos si necesitas consultarlos antes de su publicación.",
};

export default function Page() {
  return (
    <ComingSoon
      eyebrow="Legal"
      title="Términos y condiciones"
      description="Los términos y condiciones del servicio están en redacción. Escríbenos si necesitas consultarlos antes de su publicación."
    />
  );
}
