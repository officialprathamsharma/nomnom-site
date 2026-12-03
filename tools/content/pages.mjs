// Keyword landing pages for heynomnom.in. Each page has its own copy (no copying the homepage), real screenshots,
// features, an FAQ (also sent as FAQPage structured data, word for word), examples and a demo CTA.
// Only write what NomNom really does today. No invented prices, customers or numbers.
import { demoForm, EMAIL, MENU } from '../site.mjs';

const S = {
  top: { src: '/assets/app-top.jpg', alt: 'A NomNom café menu on a phone, with a latte video playing at the top' },
  swiped: { src: '/assets/app-swiped.jpg', alt: 'The “Most loved at Arabico” rail of tall dish cards on a NomNom menu, with search and Veg, Drinks and Food filters' },
  full: { pos: '50% 22%', src: '/assets/app-full.jpg', alt: 'A full NomNom menu: best sellers, then categories with veg marks and prices' },
  sheet: { src: '/assets/app-sheet.jpg', alt: 'A NomNom dish page: cappuccino video, price, prep time, served hot, kcal and a vegetarian mark' },
  dish: { src: '/assets/app-dish.jpg', alt: 'A NomNom dish page with “Goes well with” suggestions and an allergen note, on table 4' },
  dash: { src: '/assets/dashboard.jpg', alt: 'The NomNom dashboard: menu items with photos, prices, prep times, a video tag and available switches', w: 1440, h: 880 },
};

export const LANDING = [
  // ---------------------------------------------------------------- /qr-code-menu/
  {
    path: '/qr-code-menu/',
    crumb: 'QR code menu',
    title: 'QR Code Menu for Restaurants in India · NomNom',
    description: 'A QR code menu for restaurants that guests enjoy: dish videos, veg marks, search, a code per table and optional ordering. No app needed. Book a demo.',
    hero: {
      eyebrow: 'QR code menu for restaurants',
      h1: 'A QR code menu your guests <span class="heat">want to scroll.</span>',
      lede: 'Most QR menus open a PDF. NomNom opens a fast, phone-first menu with short dish videos, veg and non-veg marks, search and your best sellers up front. Each table gets its own code.',
      points: ['Opens in the phone camera, no app', 'A printable QR for every table', 'Change prices and sold-out dishes in seconds'],
      visual: { type: 'phone', ...S.top },
    },
    sections: [
      { type: 'features', eyebrow: 'What guests get', h2: 'More than your PDF on a phone', lede: 'A contactless menu for restaurants should be easier to read than the printed one, not harder. Here’s what opens when a guest scans the code on the table.', items: [
        ['Dishes in motion', 'Short, muted clips of your signature dishes play as guests scroll, one at a time, so the menu stays calm and fast.'],
        ['Veg, non-veg and egg marks', 'Every dish carries the mark Indian guests look for, and the Veg filter shows vegetarian food in one tap.'],
        ['Search that understands', 'Guests type “something cold without coffee” or “veg meal under ₹300” and get exactly that, with no AI guesswork.'],
        ['Best sellers first', 'A “Most loved” rail and your chef’s or barista’s picks sit at the top, before the full menu.'],
        ['Prices always visible', 'Rows show the name, a short description, the price and helpful pills such as prep time, hot or cold, and spice.'],
        ['Built for mobile data', 'Photos load first, small video files follow, and autoplay switches off for data saver and slow connections.'],
      ] },
      { type: 'shots', alt: true, eyebrow: 'Screens', h2: 'What a NomNom QR menu looks like', items: [
        { ...S.swiped, title: 'The first screen', caption: 'Search, quick filters and the dishes guests love most, as tall video cards.' },
        { ...S.full, title: 'The full menu', caption: 'Tidy categories, veg marks, prices and one-tap jumps between sections.' },
        { ...S.sheet, title: 'The dish page', caption: 'The clip, price, prep time, calories and the diet mark, all in one place.' },
      ] },
      { type: 'steps', eyebrow: 'Setup', h2: 'How to get your QR code menu live', items: [
        ['Send us your menu', 'An Excel or CSV file, your Zomato link, or photos of the printed menu.'],
        ['We add photos and clips', 'Start with your 10–20 signature dishes. Phone clips are fine.'],
        ['Print your table QRs', 'Type your table numbers (“1-12, Patio 1”) and print the sheet.'],
        ['Guests scan and browse', 'Every code opens your menu with that table number. Turn ordering on when you’re ready.'],
      ] },
      { type: 'compare', eyebrow: 'Compared', h2: 'PDF QR menu vs NomNom', head: ['', 'PDF or image QR menu', 'NomNom QR menu'], rows: [
        ['Reading on a phone', 'Pinch and zoom a printed page', 'Made for phones: large text, rows and filters'],
        ['Updating a price', 'Edit the file, upload it again', 'Type the new price, it’s live for everyone'],
        ['Sold out dishes', 'Stay on the menu', 'One tap greys them out instantly'],
        ['Showing the food', 'A photo, if any', 'Short videos of your signature dishes'],
        ['Table orders', 'Not possible', 'Optional, with the table number on every order'],
      ] },
      { type: 'examples', alt: true, eyebrow: 'Live examples', h2: 'QR menus restaurants use today', lede: 'Open any of these on your phone. They are real NomNom menus.', slugs: ['arabico', 'cafe-delhi-heights', 'pink-apron', 'beyond-bakes'] },
      { type: 'faq' },
      { type: 'links', h2: 'Read next', items: [['/blog/how-to-create-a-qr-code-menu/', 'How to create a QR code menu'], ['/blog/pdf-menu-vs-interactive-qr-menu/', 'PDF menu vs interactive QR menu'], ['/qr-table-ordering/', 'QR table ordering'], ['/video-menu/', 'Video menu software']] },
    ],
    faq: [
      ['Do guests need an app to open the QR code menu?', 'No. Guests point their phone camera at the QR code and the menu opens in the browser on Android and iPhone.'],
      ['Can every table have its own QR code?', 'Yes. Enter your table numbers, for example “1-12” or “1-8, Patio 1”, and the dashboard makes print-ready A4 table cards and a PNG for each table. Each code opens the menu with that table number.'],
      ['Can guests connect to our Wi-Fi from the table card?', 'Yes. Add your guest Wi-Fi details and each table card gets a second code that joins the Wi-Fi when scanned, and the menu shows a Wi-Fi button with copyable details.'],
      ['How do we update the menu after printing the QR codes?', 'The QR codes never change. Edit dishes, prices, photos and videos in the NomNom dashboard, press Save & publish, and every guest sees the new menu.'],
      ['Can we import our existing menu?', 'Yes. NomNom imports Excel and CSV files and Zomato menu links, so you don’t have to type your menu again.'],
    ],
  },

  // ---------------------------------------------------------------- /video-menu/
  {
    path: '/video-menu/',
    crumb: 'Video menu software',
    title: 'Video Menu Software for Restaurants & Cafés in India · NomNom',
    description: 'Video menu software built around food clips: guests scan the table QR and watch your dishes before they order. Light on mobile data. Book a NomNom demo.',
    hero: {
      eyebrow: 'Video menu software',
      h1: 'The menu where every dish <span class="heat">plays first.</span>',
      lede: 'NomNom is a video-first restaurant menu. It isn’t a QR menu with a video upload box added on: the whole menu is designed around short food clips, so guests see the stretch of the cheese and the pour of the latte before they choose.',
      points: ['Instagram-style dish cards guests swipe', 'One clip plays at a time, always muted', 'Your existing food reels work as menu clips'],
      visual: { type: 'clip', src: '/assets/clips/latte.mp4', poster: '/assets/clips/latte.jpg', alt: 'A latte being poured, as it plays on a NomNom video menu' },
    },
    sections: [
      { type: 'features', eyebrow: 'Why video-first', h2: 'Built around the clip, not around a list', lede: 'A restaurant video menu app only works if the videos feel effortless for guests and cost nothing in data or patience. Every part of NomNom is tuned for that.', items: [
        ['Featured video rails', 'Tall, swipeable cards for your most loved dishes and specials, the way guests already watch food reels.'],
        ['Video cards in the menu', 'Dishes with a clip show as full-width cards right where they sit in their category and in search results.'],
        ['One clip at a time', 'Only the dish most in view plays, muted, with no buttons. Scrolling never starts a video by accident.'],
        ['Kind to mobile data', 'Photos load first and clips are small 360p files. Autoplay turns off on data saver, 2G and reduced motion.'],
        ['Clips made in the dashboard', 'Upload any phone video. The browser shrinks it to a phone-sized MP4 before upload, and can use a frame as the dish photo.'],
        ['See what video sells', 'Insights show video dishes’ share of sales and how a video dish sells compared with a photo-only dish.'],
      ] },
      { type: 'shots', alt: true, eyebrow: 'In motion', h2: 'Food reels, on the menu at the table', lede: 'The same kind of clips you post on Instagram, shown at the moment guests decide what to order.', items: [
        { src: '/assets/clips/pizza.jpg', video: '/assets/clips/pizza.mp4', alt: 'A chicken pizza being sliced, as a NomNom menu clip', title: 'Signature dishes', caption: 'Show the texture and size that a photo can’t.' },
        { src: '/assets/clips/cappuccino.jpg', video: '/assets/clips/cappuccino.mp4', alt: 'A cappuccino being poured, as a NomNom menu clip', title: 'Drinks', caption: 'Pours and latte art sell coffee better than a list of names.' },
        { ...S.sheet, title: 'The dish page', caption: 'The clip plays at the top, with the price, diet mark and what goes well with it.' },
      ] },
      { type: 'compare', eyebrow: 'Video-first vs video add-on', h2: 'What makes a video menu work', lede: 'Many digital menus now let you attach a video to a dish. That’s different from a menu built for video.', head: ['', 'Text or PDF QR menu', 'QR menu with a video field', 'NomNom video-first menu'], rows: [
        ['What guests see first', 'A list of names', 'A list, with videos inside dish pages', 'Your best dishes playing as swipeable cards'],
        ['How clips play', 'No clips', 'Guest taps play on each one', 'The dish in view plays by itself, muted, one at a time'],
        ['On slow mobile data', 'Fine', 'Depends on file sizes', 'Photos first, small clips after, autoplay off on data saver'],
        ['Adding a clip', '—', 'Upload a file', 'Any phone clip, compressed in the browser before upload'],
        ['Knowing if it works', '—', 'Usually not measured', 'Insights compare video and photo-only dishes'],
      ] },
      { type: 'steps', eyebrow: 'Getting clips', h2: 'You don’t need a film crew', items: [
        ['Pick 10–20 dishes', 'Best sellers, your most photogenic plates and the dishes you most want to sell.'],
        ['Use what you have', 'Trim existing reels to the 3–8 seconds where the dish is the star.'],
        ['Or shoot on a phone', 'Good light, a steady hand, one dish per clip, no text on screen.'],
        ['Upload from the dashboard', 'NomNom resizes each clip so it loads fast on guests’ phones.'],
      ] },
      { type: 'examples', alt: true, eyebrow: 'Live examples', h2: 'Video menus serving guests today', slugs: ['arabico', 'pink-apron', 'beyond-bakes', 'giore-bakehouse', 'monicas'] },
      { type: 'faq' },
      { type: 'links', h2: 'Read next', items: [['/blog/what-is-a-video-menu/', 'What is a video menu?'], ['/blog/instagram-style-restaurant-menu/', 'Instagram-style menus'], ['/blog/showcase-signature-dishes-and-bestsellers/', 'Showcase signature dishes'], ['/qr-code-menu/', 'QR code menu']] },
    ],
    faq: [
      ['What is video menu software?', 'Video menu software lets a restaurant show its dishes as short clips on a digital menu. With NomNom, guests scan the table QR and the menu opens with your dishes playing, plus prices, veg marks, search and optional table ordering.'],
      ['Will videos make the menu slow on mobile data?', 'NomNom loads dish photos first and only then small 360p clips of about 1 MB. Autoplay switches off for data saver, 2G connections and reduced-motion settings, and a clip that doesn’t start within 8 seconds is dropped so the photo stays.'],
      ['Can we use the reels we post on Instagram?', 'Yes, if each one shows a single dish clearly. Trim it to the few seconds where the dish is the star, without text overlays, and upload it from the dashboard.'],
      ['Does every dish need a video?', 'No. Start with 10–20 signature dishes. Everything else can show a photo, or no picture at all, and still look tidy.'],
      ['Is sound played on the menu?', 'No. Menu clips are always muted, so guests can browse at the table without disturbing anyone.'],
    ],
  },

  // ---------------------------------------------------------------- /digital-menu-for-cafes/
  {
    path: '/digital-menu-for-cafes/',
    crumb: 'Digital menu for cafés',
    title: 'Digital Menu for Cafés · QR Menu with Videos · NomNom',
    description: 'A digital menu for cafés: latte pours and desserts on video, plain-language search (“cold, no coffee”), veg marks and QR ordering. Book a NomNom demo.',
    hero: {
      eyebrow: 'Digital menu for cafés',
      h1: 'A café menu that sells the <span class="heat">second coffee.</span>',
      lede: 'Café menus are long lists of drinks that sound alike. NomNom shows the pour, the foam and the brownie cut open, and lets guests find “something cold without coffee” in one search.',
      points: ['Made for coffee, matcha, bakes and desserts', 'Hot or cold, coffee or not, in one tap', 'Bakery sizes like 500 g / 1 kg'],
      visual: { type: 'phone', ...S.swiped },
    },
    sections: [
      { type: 'features', eyebrow: 'Made for cafés', h2: 'What a café needs from a QR menu', items: [
        ['Search the way guests talk', '“Iced, no coffee”, “not sweet”, “quick snack”, “under ₹250”: the search understands everyday words and shows what it understood.'],
        ['Hot, cold and coffee filters', 'Guests leave out coffee, dairy, gluten or nuts, and choose hot or cold, without asking the counter.'],
        ['Barista’s picks', 'Rename the featured rails to fit your café, like “Barista’s Picks” or “Fresh from the oven”.'],
        ['Sizes and weights', 'Guests pick 500 g or 1 kg, Small or Large, when they add a cake or a drink.'],
        ['Desserts that make the case', 'A clip of your cheesecake or brownie does the selling, at the moment guests are deciding.'],
        ['Sold out by 4 pm?', 'Switch a bake off in one tap and guests stop seeing it straight away.'],
      ] },
      { type: 'shots', alt: true, eyebrow: 'Screens', h2: 'A QR menu for cafés, on a guest’s phone', items: [
        { ...S.top, title: 'Opens with your signature drink', caption: 'A latte pour plays as the first card, not a list of 40 drink names.' },
        { ...S.dish, title: 'Pairings', caption: '“Goes well with” suggests a sandwich or a bake with each drink.' },
        { src: '/assets/clips/latte.jpg', video: '/assets/clips/latte.mp4', alt: 'A latte pour clip on a NomNom café menu', title: 'Drinks in motion', caption: 'Pours and textures that photos flatten.' },
      ] },
      { type: 'steps', eyebrow: 'How to digitise your café menu', h2: 'Live in four steps', items: [
        ['Share your menu', 'Excel, CSV, a Zomato link or photos of the board.'],
        ['Clip your best sellers', 'Ten good clips beat a hundred photos. Start with the drinks people ask about.'],
        ['Print table and counter QRs', 'Table cards, or one code at the counter if you don’t serve at tables.'],
        ['Update daily', 'Prices, specials and sold-out bakes from your phone.'],
      ] },
      { type: 'examples', eyebrow: 'Live examples', h2: 'Cafés and bakeries on NomNom', slugs: ['arabico', 'beyond-bakes', 'drips-coffee-house', 'giore-bakehouse', 'monicas', 'pink-apron'] },
      { type: 'faq', alt: true },
      { type: 'links', h2: 'Read next', items: [['/blog/how-to-digitise-your-cafe-menu/', 'How to digitise your café menu'], ['/blog/instagram-style-restaurant-menu/', 'Instagram-style menus'], ['/qr-table-ordering/', 'QR table ordering'], ['/pricing/', 'Pricing']] },
    ],
    faq: [
      ['We’re a small café. Is a digital menu worth it?', 'A QR menu for cafés saves reprinting every time a price or special changes, and shows your drinks and desserts in a way a printed card can’t. NomNom starts with a 30-day pilot so you can see how guests use it before deciding.'],
      ['We don’t have table service. Can guests still order?', 'Table ordering is optional. You can run NomNom as a view-only menu with a QR at the counter, or switch ordering on so orders arrive with the table number.'],
      ['Can guests filter out coffee or dairy?', 'Yes. The filters let guests leave out coffee, dairy, gluten or nuts, choose hot or cold, and pick vegetarian, vegan or no egg.'],
      ['Can we show cake weights like 500 g and 1 kg?', 'Yes. Add sizes to a dish and guests choose the size, with its own price, when they add it.'],
    ],
  },

  // ---------------------------------------------------------------- /qr-table-ordering/
  {
    path: '/qr-table-ordering/',
    crumb: 'QR table ordering',
    title: 'QR Table Ordering System for Restaurants · Scan & Order · NomNom',
    description: 'QR table ordering for restaurants in India: guests scan, watch the dish and order. Orders ring at your counter with the table number. Book a NomNom demo.',
    hero: {
      eyebrow: 'QR table ordering system',
      h1: 'Scan, watch, order. <span class="heat">Straight to your counter.</span>',
      lede: 'With NomNom’s scan and order restaurant menu, guests add dishes from the table QR and orders arrive in your dashboard with the table number. They pay at the counter as usual.',
      points: ['Switch ordering on or off any time', 'Live order screen that rings until accepted', 'Kitchen tickets and CSV export'],
      visual: { type: 'phone', ...S.dish },
    },
    sections: [
      { type: 'steps', eyebrow: 'How it works', h2: 'From the table to the kitchen', items: [
        ['Guest scans the table QR', 'The menu opens already set to their table number.'],
        ['Adds dishes and notes', '“Less spicy”, a size, a second coffee. The cart shows the total.'],
        ['Places the order', 'It rings in your dashboard with the table number.'],
        ['Follows the status', 'Sent, Preparing, Ready, Served, on the guest’s phone.'],
      ] },
      { type: 'features', alt: true, eyebrow: 'For your team', h2: 'An order screen built for a busy floor', items: [
        ['New, Preparing, Ready', 'Orders move across three live lanes, updated instantly on every screen.'],
        ['Rings until accepted', 'New orders ring every 15 seconds, flash the tab title and can send a desktop or push alert.'],
        ['Kitchen tickets', 'Print a ticket for each order, or set up automatic printing.'],
        ['Works with your POS routine', 'Tick “Entered in POS” after punching an order into your billing system. Direct POS sync is on our roadmap.'],
        ['Safe by design', 'Every order is re-priced from your published menu, sold-out dishes are refused, and each table is rate-limited.'],
        ['Table service requests', 'Guests can call a waiter, ask for the bill, water or cutlery from the menu.'],
      ] },
      { type: 'shots', eyebrow: 'Screens', h2: 'What guests and staff see', items: [
        { ...S.sheet, title: 'Watch, then add', caption: 'The dish page plays the clip with the price and an Add button.' },
        { ...S.dish, title: 'Suggestions', caption: '“Goes well with” offers a side or a drink, so tables add one more thing.' },
        { ...S.dash, wide: true, title: 'Your dashboard', caption: 'Manage dishes and availability; orders and insights sit alongside in the same dashboard.' },
      ] },
      { type: 'compare', alt: true, eyebrow: 'Compared', h2: 'Table ordering, with and without QR', head: ['', 'Waiter takes the order', 'NomNom QR table ordering'], rows: [
        ['When guests are ready', 'Wait to catch a waiter', 'Order the moment they decide'],
        ['Adding one more item', 'Another wait', 'A tap from the same menu'],
        ['Order accuracy', 'Written or remembered', 'Exactly what the guest chose, with notes'],
        ['Staff time', 'Taking and repeating orders', 'Serving, recommending, clearing tables'],
      ] },
      { type: 'examples', eyebrow: 'Live examples', h2: 'Open a live menu', lede: 'Open one of these on your phone to try the guest side. Whether ordering is switched on is up to each restaurant.', slugs: ['arabico', 'pink-apron', 'lobby-co', 'cafe-delhi-heights'] },
      { type: 'faq', alt: true },
      { type: 'links', h2: 'Read next', items: [['/blog/how-qr-table-ordering-works/', 'How QR table ordering works'], ['/menu-management/', 'Menu management'], ['/qr-code-menu/', 'QR code menu'], ['/pricing/', 'Pricing']] },
    ],
    faq: [
      ['How do guests pay with QR table ordering?', 'Guests place the order from the menu and pay at the counter as they do today. NomNom doesn’t take payments on the menu.'],
      ['Can we turn table ordering off?', 'Yes. One switch in the dashboard turns ordering on or off instantly. With it off, NomNom works as a view-only menu.'],
      ['How does the kitchen get the order?', 'Orders appear live in the dashboard with the table number and ring until someone accepts them. You can print a kitchen ticket for each order or set up automatic printing.'],
      ['Does it connect to our POS?', 'Not directly yet. Staff tick “Entered in POS” after punching an order into the billing system, and the day’s orders can be exported as CSV. Direct POS sync is on our roadmap.'],
      ['Can guests misuse the ordering?', 'Orders are checked on our server: prices come from your published menu, sold-out dishes are refused, and each table can place at most 6 orders every 10 minutes.'],
    ],
  },

  // ---------------------------------------------------------------- /menu-management/
  {
    path: '/menu-management/',
    crumb: 'Menu management',
    title: 'Restaurant Menu Management Software · NomNom Dashboard',
    description: 'Restaurant menu management software for phone or laptop: update prices, mark dishes sold out, upload clips, import from Excel or Zomato, print table QRs.',
    hero: {
      eyebrow: 'Restaurant menu management software',
      h1: 'Change the menu in seconds. <span class="heat">Every table sees it.</span>',
      lede: 'One dashboard for dishes, prices, photos, clips, sold-out items, table QR codes, orders and insights. Press Save & publish and the menu updates for every guest, without reprinting.',
      points: ['Works on a phone or a laptop', 'Import from Excel, CSV or Zomato', 'Secure owner sign-in'],
      visual: { type: 'wide', ...S.dash },
    },
    sections: [
      { type: 'features', eyebrow: 'Everyday control', h2: 'Everything you change on a menu, in one place', items: [
        ['Prices and dishes', 'Add, edit, duplicate, reorder and remove dishes. Search and filter by category.'],
        ['Sold out in one tap', 'An available switch on every dish. Guests stop seeing it immediately.'],
        ['Rich dish details', 'Prep time, kcal, veg / egg / non-veg, vegan, gluten-free, spice, hot or cold, allergens, badges, a story and a chef’s note.'],
        ['Photos without the weight', 'Uploads are turned into small WebP copies in the browser, so guests download far less.'],
        ['Clips made phone-sized', 'Upload any phone clip up to 15 seconds; it’s compressed before upload, typically to 1–3 MB.'],
        ['Your brand', 'Name, tagline, logo, colours, a cover image and an optional spotlight video at the top of the menu.'],
      ] },
      { type: 'steps', alt: true, eyebrow: 'Getting your menu in', h2: 'Import instead of typing', items: [
        ['Excel or CSV', 'Column names are matched loosely (“Item Name”, “Rate (₹)”, “Veg/Non-Veg”). A template is included.'],
        ['A Zomato link', 'Paste your listing and the full item list comes in.'],
        ['Add or replace', '“Add” updates dishes with the same name and keeps their photos; “Replace” swaps everything but your branding.'],
        ['Then add the magic', 'Photos and clips for your signature dishes, featured rails and badges.'],
      ] },
      { type: 'features', eyebrow: 'Beyond the menu', h2: 'Tables, orders and insights', items: [
        ['Tables & QR', 'Type “1-12” or “1-8, Patio 1” and print A4 table cards, with an optional Wi-Fi code.'],
        ['Live orders', 'New, Preparing and Ready lanes, kitchen tickets, and CSV export of the day’s orders.'],
        ['Insights', 'Revenue, orders, average order, top items, busiest hours and tables, items nobody ordered, and video vs photo sales.'],
      ] },
      { type: 'examples', alt: true, eyebrow: 'Live examples', h2: 'Menus managed with NomNom', slugs: ['cafe-delhi-heights', 'lobby-co', 'arabico', 'beyond-bakes'] },
      { type: 'faq' },
      { type: 'links', h2: 'Read next', items: [['/blog/how-to-digitise-your-cafe-menu/', 'How to digitise your café menu'], ['/qr-table-ordering/', 'QR table ordering'], ['/video-menu/', 'Video menu software'], ['/pricing/', 'Pricing']] },
    ],
    faq: [
      ['How fast do menu changes go live?', 'As soon as you press Save & publish. Every guest who opens the menu after that sees the new prices, dishes and photos.'],
      ['Can staff mark dishes sold out without changing prices?', 'Yes. The available switch on each dish is separate from editing, so staff can mark dishes sold out quickly.'],
      ['Can we import our menu from Zomato?', 'Yes. Paste your Zomato link and NomNom imports the item list. Excel and CSV files work too.'],
      ['Which details can we show for each dish?', 'Price, sizes, prep time, calories, category, description, veg / egg / non-veg, vegan, gluten-free, contains coffee, spice level, hot or cold, allergens, badges, a story and a chef’s note.'],
      ['Do we need a computer?', 'No. The dashboard works on a phone, a tablet or a laptop.'],
    ],
  },

  // ---------------------------------------------------------------- /demo/
  {
    path: '/demo/',
    crumb: 'Live demo',
    title: 'Interactive Restaurant Menu Demo · Try NomNom Live',
    description: 'Try an interactive restaurant menu demo: open real NomNom video menus from cafés and restaurants in India, then book a demo with your own dishes.',
    hero: {
      eyebrow: 'Interactive restaurant menu demo',
      h1: 'Try a NomNom menu <span class="heat">right now.</span>',
      lede: 'These are real menus guests use at partner cafés and restaurants. Tap through them like a guest would: swipe the video cards, search, filter veg, open a dish. Then book a demo with your own menu.',
      ctas: '<a class="btn btn-heat" href="#try" data-track="cta_explore_menu">Explore a live menu</a><a class="btn btn-ghost" href="#book" data-track="cta_book_demo">Book a demo</a>',
      visual: { type: 'phone', ...S.top },
    },
    sections: [
      { type: 'html', id: 'try', eyebrow: 'Live menus', h2: 'Pick a menu to explore', lede: 'On a computer, the menu runs inside the phone below. On a phone, it opens full screen.', html: `
        <div class="live-demo">
          <div class="phone"><iframe id="demo-frame" title="A live NomNom menu" loading="lazy" src="${MENU}?r=arabico&amp;preview"></iframe></div>
          <div>
            <div class="menu-pick" role="group" aria-label="Choose a menu">
              <button type="button" data-slug="arabico" aria-pressed="true"><b>Arabico</b><span>Specialty coffee café, Janakpuri · many dishes on video</span></button>
              <button type="button" data-slug="pink-apron" aria-pressed="false"><b>Pink Apron</b><span>Desserts made fresh to order</span></button>
              <button type="button" data-slug="beyond-bakes" aria-pressed="false"><b>Beyond Bakes</b><span>Coffee, cakes and conversations</span></button>
              <button type="button" data-slug="cafe-delhi-heights" aria-pressed="false"><b>Cafe Delhi Heights</b><span>A large multi-cuisine restaurant menu</span></button>
            </div>
            <p class="qr-box"><img id="demo-qr" alt="QR code that opens the selected menu on your phone" width="104" height="104"><span>Or scan this with your phone to open the menu you picked, exactly as guests do.</span></p>
            <div class="ctas" style="margin-top:22px"><a class="btn btn-dark" id="demo-open" href="${MENU}?r=arabico" target="_blank" rel="noopener" data-track="cta_open_live_menu">Open full screen</a></div>
          </div>
        </div>` },
      { type: 'features', alt: true, eyebrow: 'What to try', h2: 'Five things to try in the demo', items: [
        ['Swipe the top rail', 'The tall cards are the dishes the restaurant most wants you to notice.'],
        ['Search in plain words', 'Try “cold, no coffee” or “veg under 300”.'],
        ['Tap Veg', 'Vegetarian food only, in one tap.'],
        ['Open a dish', 'Watch the clip, see the prep time and what goes well with it.'],
        ['Jump between sections', 'Use the categories, or the floating Menu button once you scroll.'],
        ['Then picture yours', 'Same menu, with your dishes, your colours and your logo.'],
      ] },
      { type: 'form', id: 'book', eyebrow: 'Book a demo', h2: 'See it with your own menu', lede: 'Tell us a little about your restaurant. We’ll set up a demo with your dishes and walk you through the dashboard.', form: { heading: 'Book a demo' } },
      { type: 'faq', alt: true },
    ],
    faq: [
      ['Are these real restaurant menus?', 'Yes. They are live NomNom menus that partner restaurants and cafés use with their guests.'],
      ['Can I see the owner dashboard?', 'Yes. Book a demo and we’ll walk you through the dashboard: editing dishes, sold-out switches, table QR codes, orders and insights.'],
      ['How long does it take to set up our own menu?', 'It depends on the size of your menu and how many clips you have. In a pilot we import your menu for you from Excel, Zomato or photos and start with your 10–20 signature dishes.'],
    ],
    cta: { h2: 'Like what you tapped?', p: 'Book a demo and we’ll show you NomNom with your own dishes.' },
    script: `
  <script src="https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js"></script>
  <script>
    (() => {
      const MENU = ${JSON.stringify(MENU)};
      const frame = document.getElementById('demo-frame'), open = document.getElementById('demo-open'), qr = document.getElementById('demo-qr');
      const narrow = matchMedia('(max-width: 860px)');
      const draw = (slug) => { try { const q = qrcode(0, 'M'); q.addData(MENU + '?r=' + slug); q.make(); qr.src = q.createDataURL(4, 0); } catch {} };
      document.querySelectorAll('.menu-pick button').forEach((b) => b.addEventListener('click', () => {
        const slug = b.dataset.slug;
        window.nomnomTrack?.('cta_explore_menu', { label: slug });
        if (narrow.matches) { window.open(MENU + '?r=' + slug, '_blank', 'noopener'); return; }
        document.querySelectorAll('.menu-pick button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        frame.src = MENU + '?r=' + slug + '&preview';
        open.href = MENU + '?r=' + slug;
        draw(slug);
      }));
      draw('arabico');
    })();
  </script>`,
  },

  // ---------------------------------------------------------------- /pricing/
  {
    path: '/pricing/',
    crumb: 'Pricing',
    title: 'Digital Menu Software Pricing · NomNom QR & Video Menus',
    description: 'NomNom pricing: ₹999 a month, GST included, for a QR video menu, table QR codes, ordering and the owner dashboard. Start with a 30-day pilot.',
    hero: {
      eyebrow: 'Digital menu software pricing',
      h1: 'One plan. <span class="heat">₹999 a month.</span>',
      lede: 'Everything NomNom does, for ₹999 a month including GST. Start with a 30-day pilot: we set it up at your restaurant, you watch how guests use it, then you decide.',
      ctas: '<a class="btn btn-heat" href="#book" data-track="cta_pilot">Start a pilot</a><a class="btn btn-ghost" href="/demo/" data-track="cta_explore_menu">Explore live menu</a>',
      visual: { type: 'phone', ...S.swiped },
    },
    sections: [
      // PRICE: ₹999 a month including GST. If it changes, update this page, the FAQ below, the blog FAQ
      // ("What does a video menu cost?") and the `offers` block in the homepage's SoftwareApplication data.
      { type: 'html', eyebrow: 'Pricing', h2: 'A 30-day pilot, then one simple plan', html: `
        <div class="plans">
          <article class="hl"><h3>30-day pilot</h3><p class="muted">Everything set up for you, so you can judge NomNom on real guests.</p>
            <ul><li>Your menu set up from Excel, Zomato or photos</li><li>10–20 dish clips, signature dishes first</li><li>A print-ready QR for every table</li><li>The owner dashboard: dishes, sold-out, prices</li><li>Table ordering, if you want it</li><li>Orders and insights</li></ul>
            <a class="btn btn-heat" href="#book" data-track="cta_pilot">Start a pilot</a></article>
          <article><h3>NomNom</h3><p class="price">₹999 <small class="muted" style="font-size:16px;font-weight:500;letter-spacing:0">a month, GST included</small></p><p class="muted">Everything NomNom does today, after your pilot.</p>
            <ul><li>Video QR menu with your dishes</li><li>A QR code for every table</li><li>Owner dashboard: prices, sold-out, photos and clips</li><li>Table ordering and service requests</li><li>Orders and insights</li></ul>
            <a class="btn btn-dark" href="#book" data-track="cta_book_demo">Get started</a></article>
        </div>` },
      { type: 'features', alt: true, eyebrow: 'Buying guide', h2: 'What to compare when pricing digital menu software', lede: 'Prices for QR and digital menus vary a lot in India. Before comparing numbers, compare what you actually get.', items: [
        ['Who does the setup', 'Typing in a 200-item menu takes days. Check whether import and setup are included.'],
        ['Photos and video', 'Can you show dish videos, and who makes them? Are files compressed for mobile data?'],
        ['Ordering', 'Is table ordering included, and how do orders reach your kitchen?'],
        ['Changes', 'Are menu changes unlimited and instant, or do they need the provider?'],
        ['Data', 'Do you see which dishes sell, by hour and by table?'],
        ['Lock-in', 'Can you export your menu and orders if you leave?'],
      ] },
      { type: 'form', id: 'book', eyebrow: 'Get started', h2: 'Start your 30-day pilot', form: { heading: 'Start a pilot', interest: 'pilot', intro: 'Tell us about your restaurant and we’ll get back to you to set up your pilot.' } },
      { type: 'faq', alt: true },
    ],
    faq: [
      ['How much does NomNom cost?', 'NomNom costs ₹999 a month, including GST. Every restaurant starts with a 30-day pilot, so you can see how guests use NomNom before deciding.'],
      ['What happens during the 30-day pilot?', 'We set up your menu from Excel, Zomato or photos, add 10–20 dish clips starting with your signature dishes, and give you print-ready QR codes for every table and the owner dashboard. You watch how guests use it, then decide.'],
      ['Can we export our menu if we stop?', 'Yes. The dashboard exports your menu as a file, and orders can be exported as CSV.'],
    ],
  },

  // ---------------------------------------------------------------- /contact/
  {
    path: '/contact/',
    crumb: 'Contact',
    title: 'Contact NomNom · Book a Demo of Our QR Video Menu',
    description: `Contact NomNom to book a demo, start a 30-day pilot or ask a question about QR and video menus for your restaurant or café. Email ${EMAIL}.`,
    hero: {
      eyebrow: 'Contact NomNom',
      h1: 'Talk to <span class="heat">NomNom.</span>',
      lede: 'Book a demo, start a pilot, or ask anything about QR and video menus for your restaurant or café.',
      ctas: `<a class="btn btn-heat" href="#book" data-track="cta_book_demo">Book a demo</a><a class="btn btn-ghost" href="mailto:${EMAIL}?subject=NomNom%20demo" data-track="email_click">Email us</a>`,
    },
    sections: [
      { type: 'html', id: 'book', html: `
        <div class="contact-grid" style="margin-top:0">
          <div class="contact-cards">
            <a href="mailto:${EMAIL}?subject=NomNom%20demo" data-track="email_click"><b>Email</b><span>${EMAIL}</span></a>
            <a href="#" data-wa hidden data-track="whatsapp_click" data-wa-text="Hi NomNom, I’d like a demo for my restaurant."><b>WhatsApp</b><span>Message us on WhatsApp</span></a>
            <a href="/demo/" data-track="cta_explore_menu"><b>Live demo</b><span>Open a real NomNom menu on your phone</span></a>
            <a href="${MENU}admin/"><b>Already a partner?</b><span>Sign in to your dashboard</span></a>
          </div>
          ${demoForm({ heading: 'Send us a message' })}
        </div>` },
      { type: 'faq', alt: true },
    ],
    faq: [
      ['What happens after I send the form?', 'We get in touch using the phone number or email you gave, to set up a demo with your own dishes or answer your question.'],
      ['Do you work with restaurants outside Delhi?', 'NomNom menus are live at cafés, bakeries and restaurants in Delhi, Chandigarh and Ludhiana. Get in touch wherever you are in India.'],
    ],
    cta: { h2: 'Prefer to look first?', p: 'Open a live NomNom menu and tap through it like a guest.' },
  },

  // ---------------------------------------------------------------- /about/
  {
    path: '/about/',
    crumb: 'About',
    title: 'About NomNom · Video-First QR Menus for Restaurants',
    description: 'NomNom makes video-first QR menus for modern restaurants and cafés in India, so guests see every dish in motion at the moment they choose what to order.',
    hero: {
      eyebrow: 'About NomNom',
      h1: 'Menus that make people <span class="heat">hungry.</span>',
      lede: 'NomNom (you may know us as Hey NomNom, from our web address) makes video-first QR menus for modern restaurants and cafés in India. We started from one question: your Instagram makes people hungry, so why doesn’t your menu?',
      visual: { type: 'clip', src: '/assets/clips/pizza.mp4', poster: '/assets/clips/pizza.jpg', alt: 'A pizza being sliced on a NomNom menu' },
    },
    sections: [
      { type: 'html', eyebrow: 'Why we exist', h2: 'The moment that decides the order', html: `
        <div class="prose" style="margin:24px 0 0; max-width: 760px">
          <p>Restaurants spend real money and effort on food photography, reels and delivery-app listings to bring guests through the door. Then, at the table, the guest reads “Pineapple Trifecta”, can’t picture it, and orders the usual.</p>
          <p>NomNom puts your food in motion at that exact moment. Guests scan the QR on the table, see your signature dishes playing, find what they want with simple filters and search, and, if you like, order from the same screen.</p>
          <p>A QR menu puts your menu on a phone. NomNom makes guests want to order from it.</p>
        </div>` },
      { type: 'features', alt: true, eyebrow: 'How we build', h2: 'What we care about', items: [
        ['Fast on real phones', 'Indian mobile data isn’t always 5G. Photos load first, clips are small, and autoplay backs off on slow connections.'],
        ['Made for Indian menus', 'Veg, egg and non-veg marks, ₹ prices, sizes like 500 g and 1 kg, and import from Zomato.'],
        ['No app, no sign-up', 'Guests use their phone camera. That’s it.'],
        ['Owners in control', 'Every change is yours to make, from your phone, and live in seconds.'],
        ['Honest numbers', 'Insights show what sells, including whether video dishes sell better than photo-only ones on your own menu.'],
        ['We set it up', 'Every partner starts with a pilot where we import the menu and prepare the first clips.'],
      ] },
      { type: 'examples', eyebrow: 'Partners', h2: 'Where NomNom is live', lede: 'Cafés, bakeries and restaurants in Delhi, Chandigarh and Ludhiana use NomNom menus today.', slugs: ['arabico', 'cafe-delhi-heights', 'pink-apron', 'monicas', 'beyond-bakes', 'lobby-co'] },
      { type: 'links', alt: true, h2: 'Get in touch', items: [[`mailto:${EMAIL}`, EMAIL], ['/contact/', 'Contact page'], ['/demo/', 'Live demo'], ['/blog/', 'Our guides']] },
    ],
    faq: [],
    cta: { h2: 'Want your dishes in motion?', p: 'Start with a 30-day pilot. We set it up, you watch how guests use it, then you decide.' },
  },
];
