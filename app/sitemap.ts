import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/especialidades",
    "/profesionales",
    "/publicaciones",
    "/cursos",
  ].map((ruta) => ({ url: "https://www.estudiojuridicoconvs.com.ar" + ruta }))
}
