/**
 * Site-wide settings. Every value marked PENDIENTE is a placeholder that
 * must be replaced with confirmed information before launch.
 */
export const site = {
  name: 'AstroSincronía',
  description:
    'Lecturas de carta natal con mirada psicológica y evolutiva. Sesiones online en español para conocerte, entender tus ciclos y acompañar tus momentos de cambio.',
  locale: 'es',

  /** PENDIENTE: nombre profesional de la astróloga o astrólogo. */
  practitioner: '[Nombre por confirmar]',

  /** PENDIENTE: correo de contacto. */
  email: 'hola@ejemplo.com',

  /**
   * Booking scheduler URL. Accepts a Calendly or Cal.com scheduling link,
   * e.g. https://calendly.com/usuario/carta-natal or https://cal.com/usuario/carta-natal.
   * Empty string = scheduler not connected yet; pages show a contact fallback.
   */
  bookingUrl: '',

  /**
   * Newsletter form endpoint (POST, field name "email"). Works with most
   * providers' hosted form endpoints. Empty string = not connected yet.
   */
  newsletterAction: '',

  /** PENDIENTE: perfiles reales. Leave a URL empty to hide that network. */
  social: [
    { label: 'Instagram', url: '' },
    { label: 'YouTube', url: '' },
  ],

  nav: [
    { label: 'Inicio', href: '/' },
    { label: 'Sesiones', href: '/sesiones/' },
    { label: 'Blog', href: '/blog/' },
    { label: 'Preguntas', href: '/preguntas-frecuentes/' },
  ],
} as const;
