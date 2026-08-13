import type { Metadata } from "next";

import { ComingSoon } from "@/components/layout/ComingSoon";

export const metadata: Metadata = {
  title: "Privacidad",
  description: "La política de tratamiento de datos personales está en redacción. Escríbenos si necesitas conocerla antes de su publicación.",
};

export default function Page() {
  return (
    <ComingSoon
      eyebrow="Legal"
      title="Privacidad"
      description="La política de tratamiento de datos personales está en redacción. Escríbenos si necesitas conocerla antes de su publicación."
    />
  );
}
