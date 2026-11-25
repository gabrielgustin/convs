import { Scale, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 max-w-7xl mx-auto">
          {/* Logo y descripción */}
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center gap-3">
              <Scale className="w-8 h-8 text-primary" strokeWidth={1.5} />
              <div>
                <h3 className="font-serif text-2xl font-medium">CONVS</h3>
                <p className="text-sm text-primary">Abogados Asociados</p>
              </div>
            </div>
            <p className="text-secondary-foreground/80 leading-relaxed max-w-md">
              Estudio jurídico integrado por profesionales con trayectorias y especializaciones diversas. Brindamos asesoramiento legal integral, estratégico y personalizado.
            </p>
          </div>

          {/* Contacto */}
          <div className="space-y-4">
            <h4 className="font-serif text-xl font-medium">Contacto</h4>
            <div className="space-y-3">
              <a
                href="tel:+543515223799"
                className="flex items-center gap-2 text-secondary-foreground/80 hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm">+54 351 522-3799</span>
              </a>
              <a
                href="mailto:contacto@convs.com.ar"
                className="flex items-center gap-2 text-secondary-foreground/80 hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span className="text-sm">contacto@convs.com.ar</span>
              </a>
              <div className="flex items-start gap-2 text-secondary-foreground/80">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span className="text-sm">
                  Calle Sucre 135, Piso 2, Oficina 3<br />
                  Ciudad de Córdoba
                </span>
              </div>
            </div>
          </div>

          {/* Horarios */}
          <div className="space-y-4">
            <h4 className="font-serif text-xl font-medium">Horarios</h4>
            <div className="space-y-2 text-sm text-secondary-foreground/80">
              <p className="text-secondary-foreground">Lunes a Viernes</p>
              <p className="font-medium text-secondary-foreground">9:00 - 18:00 hs</p>
              <p className="pt-2">Atención con turno previo</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-secondary-foreground/10 mt-12 pt-8 text-center">
          <p className="text-sm text-secondary-foreground/60">
            © {new Date().getFullYear()} CONVS Abogados Asociados. Todos los derechos reservados.
          </p>
          <div className="mt-6 inline-flex items-center gap-3 text-secondary-foreground/60">
            {/* Firma de Autogestiva: pastilla con flecha para invitar a visitar autogestiva.com.ar */}
            <a
              href="https://www.autogestiva.com.ar"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Desarrollado por Autogestiva (se abre en una pestaña nueva)"
              className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border [border-color:color-mix(in_srgb,currentColor_30%,transparent)] px-4 py-2 text-[13px] font-medium leading-none opacity-90 transition hover:-translate-y-0.5 hover:border-orange-500 hover:opacity-100"
            >
              <span>Desarrollado por</span>
              <svg viewBox="0 0 40 42" className="h-[1.6em] w-auto" aria-hidden="true"><path d="M0 40 L15.5 0 H24.5 L40 40 H30.5 L20 13 L9.5 40 Z" fill="currentColor" /><path transform="translate(-4.4 -6) scale(1.2)" d="M19 22 V37.5 l3.9-3.7 2.9 6 2.8-1.4-2.9-5.9 h5.3z" fill="#f97316" /></svg>
              <svg viewBox="0 0 24 24" className="h-[0.95em] w-auto opacity-60 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-500 group-hover:opacity-100" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
