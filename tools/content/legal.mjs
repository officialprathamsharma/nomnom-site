// Terms of use and privacy policy for heynomnom.in and every menu on menu.heynomnom.in.
// Built into /terms/ and /privacy/ by tools/build-pages.mjs. Change `updated` whenever the text changes.
import { EMAIL } from '../site.mjs';

const mail = `<a href="mailto:${EMAIL}">${EMAIL}</a>`;

export const LEGAL = [
  {
    path: '/terms/',
    crumb: 'Terms',
    title: 'Terms of Use · NomNom',
    description: 'The terms for using NomNom menus and heynomnom.in, including who is responsible for the prices, photos and videos on a restaurant’s menu.',
    h1: 'Terms of use',
    updated: '2026-12-08',
    html: `
      <p>NomNom makes QR video menus for restaurants, cafés, bakeries, hotels and other food businesses (“restaurants”). These terms cover this website (heynomnom.in) and every menu on menu.heynomnom.in. By using them, you agree to these terms.</p>

      <h2>Menus are the restaurant’s own</h2>
      <p>Each menu belongs to the restaurant whose name is on it. <b>The restaurant adds and sets its dishes, prices, photos, videos, descriptions, offers, opening hours and other details, and is responsible for them.</b> NomNom provides the software that shows the menu; it doesn’t cook, sell, price or deliver any food.</p>
      <ul>
        <li><b>Prices</b> may change, and may not include taxes, service charges or packaging. The price the restaurant charges you is the price that applies.</li>
        <li><b>Photos and videos</b> show how a dish is meant to look. The dish you get can look different.</li>
        <li><b>Veg, egg and non-veg marks, allergens, ingredients and spice levels</b> come from the restaurant. If you have an allergy or a dietary need, please check with the staff before you order.</li>
        <li><b>Availability, prep times and offers</b> are set by the restaurant and can change at any time.</li>
      </ul>
      <p>NomNom isn’t responsible for the accuracy of menu content, or for the food, service, prices, bills, refunds or anything else between you and the restaurant. Questions or complaints about an order go to the restaurant.</p>

      <h2>Ordering and payments</h2>
      <p>Some menus let you order from your table or room, or send an order to the restaurant on WhatsApp. Your order goes to that restaurant, which decides whether to accept it. The contract for the food is between you and the restaurant.</p>
      <p>When a menu offers UPI, your payment goes from your UPI app straight to the restaurant’s own UPI account. NomNom never receives, holds or handles your money, and doesn’t see your bank or UPI details. Payment problems and refunds are handled by the restaurant and your bank or UPI app.</p>
      <p>Please only place orders you mean to pay for, from the place you’re ordering for. Restaurants may cancel orders they can’t verify.</p>

      <h2>For restaurants</h2>
      <p>If you publish a menu with NomNom, you confirm that you have the right to use everything you upload (photos, videos, logos, text), that your prices and details are accurate, and that your menu follows the law, including food labelling and pricing rules. You’re responsible for your menu content, your orders and your dealings with guests. Your use of NomNom is also covered by any agreement or pilot terms you have with us.</p>

      <h2>Using the site and menus</h2>
      <ul>
        <li>Don’t misuse the menus or this site: no fake or abusive orders, attempts to break or overload the service, or scraping.</li>
        <li>NomNom’s software, design and brand belong to NomNom. Restaurant names, logos, photos and videos belong to the restaurants.</li>
        <li>We may change, pause or stop any part of the service, and remove content that breaks these terms or the law.</li>
      </ul>

      <h2>Liability</h2>
      <p>NomNom is provided “as is”. We work to keep it fast and available, but we can’t promise it will always be error-free or online. To the extent the law allows, NomNom isn’t liable for indirect or consequential losses, or for any loss arising from a restaurant’s menu content, food, service, prices or payments.</p>

      <h2>Changes and contact</h2>
      <p>We may update these terms; the date at the top shows the latest version. These terms are governed by the laws of India. For questions, or to report content on a menu, write to ${mail}.</p>`,
  },
  {
    path: '/privacy/',
    crumb: 'Privacy',
    title: 'Privacy Policy · NomNom',
    description: 'What NomNom collects when you use a NomNom menu or heynomnom.in, why, who sees it and how to ask us to delete it.',
    h1: 'Privacy policy',
    updated: '2026-12-08',
    html: `
      <p>This policy explains what NomNom collects when you open a NomNom menu (menu.heynomnom.in) or use this website (heynomnom.in), and what we do with it. We collect as little as we can.</p>

      <h2>Browsing a menu</h2>
      <p>You don’t need an account or an app. Opening and browsing a menu doesn’t ask for your name, phone number or location, and we don’t use advertising or tracking cookies. Your cart, your last orders and the name and phone number you typed are kept on your own phone (in your browser’s storage) so you don’t have to enter them again; clearing your browser data removes them.</p>

      <h2>When you order or ask for service</h2>
      <p>If you order from your table or room, we store the order for the restaurant: the items, total, table or room, any note, your name and phone number, the order’s status and whether you said you paid by UPI. Requests like “call waiter” store the table and the request. The restaurant uses these to prepare your order, contact you about it and keep its records.</p>
      <p>WhatsApp orders are written into a WhatsApp message on your phone and sent by you to the restaurant; NomNom doesn’t store them. WhatsApp’s own privacy policy applies to that chat.</p>
      <p>UPI payments happen in your UPI app, straight to the restaurant. NomNom never sees your bank, card or UPI details.</p>

      <h2>On this website</h2>
      <p>If you book a demo or contact us, we keep what you send (such as your name, business, city, phone and email) to reply and follow up. We don’t sell it or share it for marketing.</p>
      <p>This website (heynomnom.in, not the menus) uses Google Analytics to count visits and see which pages and buttons people use, such as “Book a demo”. It sets analytics cookies and shares your browser’s usage data with Google, which processes it for us. We’ve turned off Google’s optional data sharing, and we don’t use it for advertising. You can block it with your browser’s privacy settings or Google’s <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener">opt-out add-on</a>.</p>

      <h2>Who sees your information</h2>
      <ul>
        <li><b>The restaurant</b> you ordered from sees your order and contact details in its NomNom dashboard. It decides how it uses them, under its own policies.</li>
        <li><b>NomNom</b> can see them to run and support the service, fix problems and prevent misuse.</li>
        <li><b>Service providers</b> that host the service for us: Supabase (database and file storage), GitHub Pages (the website), and content networks that serve fonts and code libraries (Google Fonts, jsDelivr), and Google Analytics on this website. They see what they need to deliver pages, store data and count visits.</li>
        <li>Authorities, if the law requires it.</li>
      </ul>
      <p>We don’t sell personal information.</p>

      <h2>How long we keep it</h2>
      <p>Orders and service requests are kept for the restaurant’s records while it uses NomNom, and deleted when the restaurant’s account is deleted. Demo requests are kept while we’re in touch and deleted on request.</p>

      <h2>Your choices</h2>
      <p>You can ask us to see, correct or delete the personal information we hold about you, and you can withdraw your consent at any time, as Indian data protection law (including the Digital Personal Data Protection Act, 2023) provides. Write to ${mail} with the restaurant’s name and the date of your order, and we’ll reply within 30 days. You can also ask the restaurant directly.</p>

      <h2>Security and children</h2>
      <p>Data is sent over HTTPS and access is limited: each restaurant only sees its own orders. NomNom isn’t meant for children to use on their own.</p>

      <h2>Changes and contact</h2>
      <p>We may update this policy; the date at the top shows the latest version. Questions or requests: ${mail}.</p>`,
  },
];
