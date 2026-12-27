// Everything that is still missing goes here. Empty values show up on the
// site as highlighted placeholders, so nothing is forgotten before launch.
export default {
  siteName: 'Tap & Ground',
  siteUrl: 'https://tapandground.gulerhirsch.com',

  // Legally required in the Impressum
  ownerName: 'Güler Hirsch',
  email: 'gulerhirsch@gmail.com',
  phone: '',               // empty: no phone line is shown
  instagram: 'guler.hirsch', // account name; empty hides the links
  street: 'Hochstr. 15',
  city: '83278 Traunstein',
  taxNote: '',             // empty: no VAT line is shown; VAT ID, or a small-business (§ 19 UStG) note, if applicable

  hostingProvider: 'GitHub Pages (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA)',

  // Contact form: the URL of a form service. If empty but `email` is set,
  // the form opens a ready-written email in the visitor's mail app instead.
  formEndpoint: 'https://formspree.io/f/mkjbkedz',
  formProvider: 'Formspree, Inc., USA',        // name and address, for the privacy policy

  // Newsletter: sign-ups arrive by email through the same form. Confirm each
  // address by hand (double opt-in) until a real newsletter provider is used.
  newsletterEndpoint: 'https://formspree.io/f/mkjbkedz',
  newsletterEmailField: 'email',
  newsletterProvider: 'Formspree, Inc., USA',  // name and address, for the privacy policy
};
