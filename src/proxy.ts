import { NextResponse, type NextRequest } from "next/server";

/**
 * SUBDOMINIOS DEL EQUIPO
 *
 *   hytrex.co               → landing principal
 *   juanmedina.hytrex.co    → ficha de Juan Medina
 *
 * La raíz del subdominio muestra la ficha (rewrite: la URL no cambia).
 * Cualquier otra página pedida desde un subdominio se redirige al dominio
 * principal, para que los enlaces del menú sigan funcionando.
 *
 * Para añadir a alguien: crea su ficha en /equipo/<slug> y añádelo aquí.
 * En local se prueba con http://juanmedina.localhost:3000
 */
const ROOT_DOMAIN = "hytrex.co";

const MEMBER_SUBDOMAINS: Record<string, string> = {
  juanmedina: "/equipo/juan-medina",
  // juanbonilla: "/equipo/juan-bonilla",  ← activar cuando exista su ficha
};

export function proxy(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").split(":")[0].toLowerCase();
  const sub = host.endsWith(`.${ROOT_DOMAIN}`)
    ? host.slice(0, -ROOT_DOMAIN.length - 1)
    : host.endsWith(".localhost")
      ? host.slice(0, -".localhost".length)
      : null;

  if (!sub || sub === "www") return NextResponse.next();

  const target = MEMBER_SUBDOMAINS[sub];
  const { pathname, search, hash } = request.nextUrl;

  // Subdominio desconocido, o página que no es la ficha → dominio principal.
  if (!target || (pathname !== "/" && pathname !== target)) {
    // En local, Next convierte la redirección en relativa y haría un bucle:
    // ahí simplemente se deja pasar la página.
    if (host.endsWith(".localhost")) return NextResponse.next();
    return new Response(null, {
      status: 307,
      headers: { Location: `https://${ROOT_DOMAIN}${pathname}${search}${hash}` },
    });
  }

  return NextResponse.rewrite(new URL(target, request.url));
}

export const config = {
  // Deja pasar archivos estáticos, imágenes y rutas internas de Next.
  matcher: ["/((?!_next/|api/|brand/|team/|favicon|icon|apple-icon|.*\\.[a-z0-9]+$).*)"],
};
