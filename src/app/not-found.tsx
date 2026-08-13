import type { Metadata } from "next";

import { ComingSoon } from "@/components/layout/ComingSoon";

export const metadata: Metadata = {
  title: "Página no encontrada",
};

export default function NotFound() {
  return (
    <ComingSoon
      eyebrow="Error 404"
      title="Esta página no existe"
      description="El enlace que seguiste no lleva a ninguna parte. Vuelve al inicio o cuéntanos qué estabas buscando."
    />
  );
}
