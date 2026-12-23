// Everything the page states about the shop, copied from its Google listing on 23 December 2026.
export const shop = {
  name: 'Maa Aashapura Jewellers',
  phone: '098927 83878',
  phoneHref: 'tel:+919892783878',
  // Country code and number, digits only, as WhatsApp links need it.
  whatsapp: '919892783878',
  closes: '10\u00A0PM',
  rating: '5.0',
  reviews: 5,
  address:
    'Shop No. 1, Jai Matadi Building, Station Road, opposite Saraswat Bank, Kalwa West, Budhaji Nagar, Bazarpeth, Thane, Maharashtra 400605',
};
export const mapHref =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(`${shop.name}, Station Road, Kalwa West, Thane 400605`);

/** Opens a WhatsApp chat with the shop, with the message already typed in. */
export const whatsappHref = (message = '') =>
  `https://wa.me/${shop.whatsapp}` + (message.trim() ? `?text=${encodeURIComponent(message.trim())}` : '');

// Indian bangle sizes: 2.6 means 2 inches and 6 sixteenths across the inside.
export const sizes = [2, 4, 6, 8, 10].map((n) => ({
  label: `2.${n}`,
  mm: (2 + n / 16) * 25.4,
}));
export const nearestSize = (mm: number) =>
  sizes.reduce((a, b) => (Math.abs(b.mm - mm) < Math.abs(a.mm - mm) ? b : a));
