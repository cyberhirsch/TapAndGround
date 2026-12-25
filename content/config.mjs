// Everything that is still missing goes here. Empty values show up on the
// site as highlighted placeholders, so nothing is forgotten before launch.
export default {
  siteName: 'TapAndGround',
  siteUrl: '',            // e.g. https://tapandground.com (once there is a domain)

  // Legally required in the Impressum
  ownerName: 'Güler Hirsch',
  email: 'gulerhirsch@gmail.com',
  phone: '',
  street: 'Hochstr. 15',
  city: '83278 Traunstein',
  taxNote: '',             // VAT ID, or a small-business (§ 19 UStG) note, if applicable

  hostingProvider: '',     // name and address, for the privacy policy

  // Contact form: the URL of a form service. If empty but `email` is set,
  // the form opens a ready-written email in the visitor's mail app instead.
  formEndpoint: '',
  formProvider: '',        // name and address, for the privacy policy

  // Newsletter: the subscribe URL of a provider with double opt-in.
  newsletterEndpoint: '',
  newsletterEmailField: 'email',
  newsletterProvider: '',  // name and address, for the privacy policy
};
