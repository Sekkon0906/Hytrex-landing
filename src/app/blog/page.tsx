import type { Metadata } from "next";

import { ComingSoon } from "@/components/layout/ComingSoon";

export const metadata: Metadata = {
  title: "Blog",
  description: "Estamos preparando los primeros artículos sobre ingeniería, producto y automatización. Muy pronto podrás leerlos aquí.",
};

export default function Page() {
  return (
    <ComingSoon
      eyebrow="Recursos"
      title="Blog"
      description="Estamos preparando los primeros artículos sobre ingeniería, producto y automatización. Muy pronto podrás leerlos aquí."
    />
  );
}
