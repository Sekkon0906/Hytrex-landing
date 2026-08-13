import type { Metadata } from "next";

import { ComingSoon } from "@/components/layout/ComingSoon";

export const metadata: Metadata = {
  title: "Políticas",
  description: "Nuestras políticas están en redacción. Si necesitas conocerlas antes de que se publiquen, escríbenos y te las hacemos llegar.",
};

export default function Page() {
  return (
    <ComingSoon
      eyebrow="Legal"
      title="Políticas"
      description="Nuestras políticas están en redacción. Si necesitas conocerlas antes de que se publiquen, escríbenos y te las hacemos llegar."
    />
  );
}
