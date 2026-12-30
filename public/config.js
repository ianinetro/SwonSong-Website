// The settings of this website. Everything you need to change before
// launch is in this file; the pages pick it up by themselves.
window.SITE = {
  // Where the app runs. "Log in" goes to <app>/login, sign-up to <app>/signup.
  app: 'https://swonsong.inetro.net',

  // Turn on once customers can really buy: the buttons then open the sign-up
  // page. Until then they open an email to `email`, or say "opening soon".
  signupOpen: false,

  // Shown on the pricing page. Use the same amounts as in Stripe.
  // Example: { month: '£12', year: '£120', note: 'excluding VAT' }
  price: { month: '', year: '', note: '' },

  // Public address for questions, and the company that sells the service
  // (named in the footer, terms and privacy notice).
  email: '',
  company: '',
  companyDetails: '',   // e.g. 'Company no. 01234567, 1 High Street, Town, AB1 2CD'
};
