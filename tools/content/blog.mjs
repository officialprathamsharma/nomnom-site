// Blog posts for heynomnom.in/blog/. Practical, accurate, no invented statistics. Case studies only with real numbers.
// Newest first. `related` links keep every post connected to the product pages.
import { MENU, srcset } from '../site.mjs';
import { MORE_POSTS } from './blog-more.mjs';

const phone = (src, alt, caption) => `<figure><div class="phone"><img src="${src}"${srcset(src, '260px')} alt="${alt}" width="780" height="1688" loading="lazy" decoding="async"></div><figcaption>${caption}</figcaption></figure>`;
const clip = (name, alt, caption) => `<figure><div class="phone"><video data-src="/assets/clips/${name}.mp4" poster="/assets/clips/${name}.jpg" muted loop playsinline preload="none" aria-label="${alt}"></video></div><figcaption>${caption}</figcaption></figure>`;

const BASE_POSTS = [
  // ------------------------------------------------------------------------------------------------
  {
    slug: 'how-qr-table-ordering-works',
    title: 'How QR Table Ordering Works',
    seoTitle: 'How QR Table Ordering Works in Restaurants (Step by Step) · NomNom',
    kicker: 'Table ordering',
    description: 'How a QR table ordering system works, from the guest scanning the code to the order reaching the kitchen, plus what to check before you switch it on.',
    lede: 'QR table ordering lets guests order from their table by scanning a code, without waiting to catch a waiter. Here’s what happens at each step, and what to decide before you turn it on.',
    date: '2026-12-03',
    keywords: ['QR table ordering system', 'scan and order restaurant menu', 'contactless menu for restaurants'],
    body: `
      <h2>The short version</h2>
      <p>Each table has its own QR code. When a guest scans it, the restaurant’s menu opens in their phone’s browser, already knowing the table number. The guest adds dishes to a cart, places the order, and it appears on a screen at the counter or in the kitchen, labelled with that table. The guest pays the usual way, at the counter or when the bill comes.</p>

      <h2>Step by step</h2>
      <h3>1. The table QR code</h3>
      <p>The code on each table is a link to your menu with the table number in it. In NomNom, you type your table numbers once (for example “1-12” or “1-8, Patio 1, Patio 2”) and print a sheet of table cards. Because the table is part of the link, nobody has to type it in.</p>
      <h3>2. The guest browses the menu</h3>
      <p>No app is involved: the phone camera opens the link in the browser. A good scan and order restaurant menu is built for a phone, with categories, search, veg and non-veg marks and clear prices. On NomNom, signature dishes play as short muted clips, so guests can see what they’re ordering.</p>
      ${phone('/assets/app-dish.jpg', 'A NomNom dish page on table 4, with Goes well with suggestions', 'The dish page knows the table (top right) and suggests what goes well with the dish.')}
      <h3>3. Adding to the cart</h3>
      <p>Guests tap Add, choose a size if there is one (Small or Large, 500 g or 1 kg), and can leave a note such as “less spicy”. A cart bar shows what they’ve picked and the total.</p>
      <h3>4. Placing the order</h3>
      <p>When the guest places the order, a well-built system checks it on the server, not on the phone. NomNom re-prices every item from your published menu (so nobody can change a price on their phone), refuses dishes you’ve marked sold out, and limits how many orders one table can place in a few minutes.</p>
      <h3>5. The order reaches your team</h3>
      <p>The order appears live in the dashboard with the table number. In NomNom, new orders ring every 15 seconds until someone accepts them, and can trigger a desktop or push alert. Staff move each order through Preparing and Ready, and can print a kitchen ticket.</p>
      <h3>6. The guest follows along</h3>
      <p>The guest sees the status change on their phone: Sent, Preparing, Ready, Served. Adding a dessert later is one more tap from the same menu.</p>

      <h2>What to decide before switching it on</h2>
      <ul>
        <li><strong>Who watches the order screen.</strong> Pick one person per shift, and a device that stays on at the counter.</li>
        <li><strong>How orders reach your billing.</strong> If your POS doesn’t connect directly, agree who punches orders in. NomNom has an “Entered in POS” tick so nothing is missed, and a CSV export of the day’s orders.</li>
        <li><strong>How guests pay.</strong> Most restaurants keep paying at the counter or at the table as usual.</li>
        <li><strong>When ordering is on.</strong> You might switch it on only for busy hours or certain areas. In NomNom it’s one switch, and with it off the menu stays view-only.</li>
        <li><strong>What staff say.</strong> Table ordering works best when staff mention it: “you can order from the QR any time”.</li>
      </ul>

      <h2>Does QR ordering replace waiters?</h2>
      <p>No, and it shouldn’t. It removes the waiting: waiting to order, waiting to add one more thing. Staff spend that time serving, recommending dishes and clearing tables. Guests who prefer to order from a person still can.</p>
      <p>See the guest side on a <a href="/demo/">live menu demo</a>, or read how <a href="/qr-table-ordering/">NomNom’s QR table ordering</a> works for your team.</p>`,
    faq: [
      ['Do guests need to download an app for QR table ordering?', 'No. The QR code opens the menu in the phone’s browser on Android and iPhone.'],
      ['How does the restaurant know which table ordered?', 'Each table’s QR code includes its table number, so every order arrives labelled with the table.'],
      ['Can guests pay through the QR menu?', 'With NomNom, guests order from the menu and pay at the counter or when the bill comes, as they do today.'],
    ],
    related: [['/qr-table-ordering/', 'QR table ordering'], ['/blog/how-to-create-a-qr-code-menu/', 'How to create a QR code menu'], ['/menu-management/', 'Menu management'], ['/demo/', 'Live demo']],
    cta: { h2: 'Switch on table ordering', p: 'NomNom adds QR table ordering to a video menu your guests enjoy using.' },
  },

  // ------------------------------------------------------------------------------------------------
  {
    slug: 'showcase-signature-dishes-and-bestsellers',
    title: 'How to Showcase Signature Dishes and Bestsellers',
    seoTitle: 'How to Showcase Signature Dishes and Bestsellers on Your Menu',
    kicker: 'Menu design',
    description: 'Practical ways to make guests notice your signature dishes and bestsellers on a printed or digital menu: placement, labels, fewer choices, pairings and video.',
    lede: 'Your best dishes only sell if guests notice them. Most menus bury them in a long list. Here’s how to make them the first thing guests see, on paper and on a phone.',
    date: '2026-12-03',
    keywords: ['signature dishes', 'bestsellers', 'interactive restaurant menu', 'food reels menu'],
    body: `
      <h2>Decide what you’re showcasing</h2>
      <p>Before changing the design, pick the dishes. Three kinds deserve the spotlight:</p>
      <ul>
        <li><strong>Signature dishes:</strong> what you want to be known for. The dish guests should tell their friends about.</li>
        <li><strong>Bestsellers:</strong> dishes that already sell well. Showing them reassures guests who don’t know what to order.</li>
        <li><strong>Dishes you want to sell more of:</strong> good margins, new launches, seasonal specials.</li>
      </ul>
      <p>Keep the list short. If ten things are highlighted, nothing is.</p>

      <h2>1. Put them first</h2>
      <p>On a phone, the first screen is the most valuable space on your menu. Don’t spend it on your logo and a list of categories. On a NomNom menu, the first thing guests see after the search bar is a rail of tall cards for your most loved dishes, then a second rail you can name yourself, like “Chef’s recommendations” or “Barista’s Picks”.</p>
      ${phone('/assets/app-swiped.jpg', 'The Most loved at Arabico rail on a NomNom menu', 'A “Most loved” rail puts bestsellers on the first screen, before the full menu.')}

      <h2>2. Label them honestly</h2>
      <p>A small “Bestseller” or “Chef’s special” badge helps, as long as it’s true. If every dish has a badge, guests stop reading them. Use one or two kinds of label and apply them to a few dishes.</p>

      <h2>3. Show them, don’t just describe them</h2>
      <p>A name and a price can’t compete with seeing the dish. A photo helps; a short clip helps more, because it shows the texture, the size and how it’s served: the cheese pull, the pour, the brownie cut open. If you already post food reels on Instagram, trim them to the few seconds where the dish is the star and use them on the menu.</p>
      ${clip('chocolate-mountain', 'Chocolate Mountain, a brownie dessert with dripping vanilla, as a menu clip', 'A few seconds of video shows what a photo can’t.')}

      <h2>4. Write descriptions that help people choose</h2>
      <p>One or two lines: what it is, what makes it yours, and anything a guest would ask (spicy? sweet? how big?). Pills such as prep time, hot or cold, and spice level answer the common questions without making guests read a paragraph.</p>

      <h2>5. Pair them with something</h2>
      <p>Suggest a drink with the signature main, or a dessert with the coffee. On NomNom, each dish page has a “Goes well with” section, so the suggestion appears exactly when the guest is looking at the dish.</p>

      <h2>6. Keep them available</h2>
      <p>Nothing hurts a signature dish more than “sorry, that’s finished” after a guest has chosen it. On a digital menu, mark it sold out the moment it runs out, so guests choose something else instead of being disappointed.</p>

      <h2>7. Check what actually sells</h2>
      <p>After a few weeks, look at the numbers. Which highlighted dishes sold more, and which didn’t move? NomNom’s Insights show top items, items nobody ordered, and how dishes with a video sell compared with photo-only dishes on your own menu. Swap what isn’t working.</p>`,
    faq: [
      ['How many dishes should I highlight on my menu?', 'A handful. Pick your signature dishes and real bestsellers, usually up to ten across the whole menu. If too many dishes are highlighted, guests stop noticing the highlights.'],
      ['Do I need professional food videos?', 'No. A recent phone, daylight and one dish per clip are enough. Trimmed Instagram reels also work if the dish is clearly the star.'],
    ],
    related: [['/video-menu/', 'Video menu software'], ['/blog/instagram-style-restaurant-menu/', 'Instagram-style menus'], ['/blog/what-is-a-video-menu/', 'What is a video menu?'], ['/menu-management/', 'Menu management']],
  },

  // ------------------------------------------------------------------------------------------------
  {
    slug: 'instagram-style-restaurant-menu',
    title: 'How to Create Instagram-Style Menus for Restaurants',
    seoTitle: 'Instagram-Style Restaurant Menus: Turn Food Reels into a Menu',
    kicker: 'Video menus',
    description: 'Guests already choose where to eat on Instagram. Here’s how to turn your food reels into an Instagram-style restaurant menu that guests swipe at the table.',
    lede: 'Your guests found you through food reels. Then they sit down and get a list of names. An Instagram-style menu brings the same swipeable, video-first feel to the table.',
    date: '2026-12-03',
    keywords: ['Instagram style restaurant menu', 'food reels menu', 'QR code video menu', 'restaurant video menu app'],
    body: `
      <h2>What “Instagram-style” means for a menu</h2>
      <p>It doesn’t mean adding your Instagram link to the menu. It means borrowing what makes reels work on a phone:</p>
      <ul>
        <li><strong>Vertical, full-width visuals</strong> instead of tiny thumbnails.</li>
        <li><strong>Motion</strong>: short clips that play on their own, without sound.</li>
        <li><strong>Swiping</strong> through a few highlights before the full list.</li>
        <li><strong>Speed</strong>: nothing to download, and it opens instantly.</li>
      </ul>
      <p>On a NomNom menu, that looks like tall, swipeable cards for your most loved dishes at the top, and video cards for dishes with a clip inside the full menu.</p>
      ${phone('/assets/app-swiped.jpg', 'Tall swipeable dish cards on a NomNom menu', 'Tall cards you swipe, like reels, with the price and veg mark on each.')}

      <h2>Step 1: Collect the reels you already have</h2>
      <p>Go through your Instagram and pick reels where one dish is clearly the star. Download the original files from your phone or from whoever made them. Reels with lots of text on screen, music-driven edits or several dishes at once don’t work well as menu clips; set those aside.</p>

      <h2>Step 2: Trim each one to the best few seconds</h2>
      <p>A menu clip is short: about 3–8 seconds of the best moment (the pour, the cut, the cheese pull). It plays muted and loops, so pick a moment that looks good on repeat. Remove text overlays and stickers; the menu shows the dish name and price.</p>

      <h2>Step 3: Fill the gaps on a phone</h2>
      <p>For important dishes with no reel, shoot one. Vertical, near a window for daylight, one dish, one action. Ten good clips of your best dishes are worth more than fifty average ones.</p>
      ${clip('latte', 'A latte pour clip', 'One dish, one moment, no text on screen.')}

      <h2>Step 4: Keep files small</h2>
      <p>Raw phone videos are large, and guests are on mobile data. Clips should be compressed to a phone-sized resolution before guests ever download them. NomNom does this in your browser when you upload a clip, typically bringing a phone video down to 1–3 MB, and serves guests an even smaller copy in the menu list. Photos load first so the menu never feels empty.</p>

      <h2>Step 5: Put the best ones up front</h2>
      <p>Choose which clips go in the top rails: your signature dishes and bestsellers. Name the rails in your own voice: “Most loved at [your café]”, “Chef’s recommendations”, “Fresh from the oven”.</p>

      <h2>Step 6: Keep it fresh</h2>
      <p>When you post a new reel for a special, add it to the menu the same day. That’s how your Instagram and your menu start working together: the reel brings guests in, and the same clip helps them order once they’re seated.</p>

      <div class="note"><p>Try it: open a <a href="/demo/">live NomNom menu</a> on your phone and swipe the top rail.</p></div>`,
    faq: [
      ['Can I use my Instagram reels on my restaurant menu?', 'Yes, if each reel shows one dish clearly. Trim it to the best few seconds, remove text overlays, and upload it as the dish’s clip.'],
      ['Will video clips use a lot of guests’ mobile data?', 'Not if they are compressed. NomNom shrinks clips when you upload them, loads photos first, and turns autoplay off for data saver and slow connections.'],
    ],
    related: [['/video-menu/', 'Video menu software'], ['/blog/what-is-a-video-menu/', 'What is a video menu?'], ['/blog/showcase-signature-dishes-and-bestsellers/', 'Showcase signature dishes'], ['/digital-menu-for-cafes/', 'Digital menu for cafés']],
  },

  // ------------------------------------------------------------------------------------------------
  {
    slug: 'how-to-digitise-your-cafe-menu',
    title: 'How to Digitise Your Café Menu',
    seoTitle: 'How to Digitise Your Café Menu: A Step-by-Step Guide · NomNom',
    kicker: 'Cafés',
    description: 'Turn a café’s printed menu or board into a digital QR menu, step by step: getting the menu in, photos and clips, QR codes, and keeping it up to date.',
    lede: 'Going digital doesn’t mean typing your whole menu into a website. Here’s a practical order of work for cafés, from the printed card to a QR menu guests enjoy.',
    date: '2026-12-03',
    keywords: ['digital menu for cafés', 'QR menu for cafés', 'digital menu software India'],
    body: `
      <h2>1. Get your menu into one clean list</h2>
      <p>Start with what you have: an Excel sheet from your POS, your Zomato listing, or the printed card. For each item you need a name, a category and a price. Descriptions, veg marks and sizes can come next.</p>
      <p>If you use NomNom, you don’t retype it: import an Excel or CSV file (column names like “Item Name” or “Rate (₹)” are recognised), or paste your Zomato link. Categories are created for you.</p>

      <h2>2. Fix the structure while you’re at it</h2>
      <p>Café menus grow by adding items to the bottom. Digitising is a good moment to tidy up:</p>
      <ul>
        <li>Group drinks and food clearly, then smaller categories (hot coffee, cold coffee, matcha, bakes, sandwiches).</li>
        <li>Merge near-duplicates and remove items you no longer make.</li>
        <li>Use sizes instead of separate items: one “Cold Coffee” with Regular and Large, one cake with 500 g and 1 kg.</li>
      </ul>

      <h2>3. Add the details guests ask about</h2>
      <p>Mark every item veg, egg or non-veg. Add “hot” or “cold”, whether a drink contains coffee, and allergens such as dairy, gluten and nuts. These let guests filter the menu themselves; on NomNom, a guest can type “cold, no coffee” and see exactly those drinks.</p>

      <h2>4. Photos first, then clips</h2>
      <p>You don’t need a photo of every item on day one. Start with your best sellers and the drinks and bakes that look great. Then add short clips for the 10–20 items you most want to sell: latte art, a pour, a brownie cut open. Phone clips are fine.</p>
      ${phone('/assets/app-top.jpg', 'A café menu on NomNom with a latte clip at the top', 'A café menu that opens with a latte pour instead of a list of names.')}

      <h2>5. Choose your QR setup</h2>
      <ul>
        <li><strong>Table service:</strong> one QR per table, so orders and service requests arrive with the table number.</li>
        <li><strong>Counter service:</strong> a QR at the counter and on the walls, so guests can browse while they queue.</li>
        <li><strong>Both:</strong> table cards plus a counter standee.</li>
      </ul>
      <p>Put guest Wi-Fi details on the table cards too; NomNom can add a second code that joins the Wi-Fi when scanned.</p>

      <h2>6. Decide on ordering</h2>
      <p>A digital menu can be view-only, or guests can order from it. Many cafés start view-only and switch on table ordering once staff are used to the dashboard. See <a href="/blog/how-qr-table-ordering-works/">how QR table ordering works</a>.</p>

      <h2>7. Make updating a daily habit</h2>
      <p>The real benefit of a digital café menu is that it’s always right. Mark bakes sold out when they run out, change a price without reprinting, add today’s special in the morning. Make it one person’s job each shift.</p>`,
    faq: [
      ['How long does it take to digitise a café menu?', 'With an import from Excel, CSV or Zomato, getting the item list in is quick. Most of the time goes into photos, clips and tidying categories, which you can do over a few days, starting with your best sellers.'],
      ['Do I need photos of every item?', 'No. Start with your best sellers and most visual items. Items without a photo still show neatly in the list.'],
    ],
    related: [['/digital-menu-for-cafes/', 'Digital menu for cafés'], ['/menu-management/', 'Menu management'], ['/blog/how-to-create-a-qr-code-menu/', 'How to create a QR code menu'], ['/pricing/', 'Pricing']],
  },

  // ------------------------------------------------------------------------------------------------
  {
    slug: 'pdf-menu-vs-interactive-qr-menu',
    title: 'PDF Menu vs Interactive QR Menu',
    seoTitle: 'PDF Menu vs Interactive QR Menu: Which Is Better? · NomNom',
    kicker: 'QR menus',
    description: 'A PDF behind a QR code is quick to set up but hard to read and update. Compare PDF and interactive QR menus on reading, updates, ordering and selling.',
    lede: 'Both open from a QR code on the table. One is a photo of your printed menu; the other is built for a phone. Here’s how they compare, and when a PDF is still fine.',
    date: '2026-12-03',
    keywords: ['interactive restaurant menu', 'QR code menu for restaurants', 'contactless menu for restaurants'],
    body: `
      <h2>What each one is</h2>
      <p><strong>A PDF menu</strong> is your printed menu saved as a file and linked to a QR code. Scanning opens the file on the guest’s phone.</p>
      <p><strong>An interactive QR menu</strong> is a small website made for phones: categories, search, filters, dish pages with photos or videos, and sometimes ordering. The QR code opens it in the browser.</p>

      <h2>Side by side</h2>
      <div class="compare"><table>
        <thead><tr><th scope="col"></th><th scope="col">PDF menu</th><th scope="col">Interactive QR menu</th></tr></thead>
        <tbody>
          <tr><th scope="row">Reading on a phone</th><td data-label="PDF menu">Pinch, zoom and scroll sideways</td><td data-label="Interactive QR menu" class="us">Text sized for a phone, one column</td></tr>
          <tr><th scope="row">Finding a dish</th><td data-label="PDF menu">Read every page</td><td data-label="Interactive QR menu" class="us">Categories, search and filters (veg, drinks, spice)</td></tr>
          <tr><th scope="row">Loading</th><td data-label="PDF menu">The whole file downloads first; big files are slow</td><td data-label="Interactive QR menu" class="us">Text first, pictures as you scroll</td></tr>
          <tr><th scope="row">Changing a price</th><td data-label="PDF menu">Edit the design, export, upload again</td><td data-label="Interactive QR menu" class="us">Edit in a dashboard, live straight away</td></tr>
          <tr><th scope="row">Sold-out dishes</th><td data-label="PDF menu">Stay on the menu</td><td data-label="Interactive QR menu" class="us">Hidden or greyed out in one tap</td></tr>
          <tr><th scope="row">Showing the food</th><td data-label="PDF menu">Whatever fits on the printed page</td><td data-label="Interactive QR menu" class="us">Photos and, on some, short dish videos</td></tr>
          <tr><th scope="row">Ordering from the table</th><td data-label="PDF menu">Not possible</td><td data-label="Interactive QR menu" class="us">Possible, with the table number</td></tr>
          <tr><th scope="row">Knowing what guests look at</th><td data-label="PDF menu">No</td><td data-label="Interactive QR menu" class="us">Order data and insights, depending on the system</td></tr>
          <tr><th scope="row">Setup effort</th><td data-label="PDF menu">Minutes, if the PDF exists</td><td data-label="Interactive QR menu" class="us">An import plus photos; more work up front</td></tr>
        </tbody>
      </table></div>

      <h2>When a PDF is still fine</h2>
      <p>If your menu is short, rarely changes and you don’t want ordering, a PDF is a reasonable stopgap. Make sure the file is small, the text is large enough to read on a phone without zooming, and the QR code always points to the latest version.</p>

      <h2>When an interactive menu pays off</h2>
      <ul>
        <li>Your menu is long, so guests need search, filters and categories.</li>
        <li>Prices, specials or availability change often.</li>
        <li>You want guests to notice signature dishes, desserts and drinks, not just read names.</li>
        <li>You want table ordering or service requests now or later.</li>
        <li>You want to know what sells, by dish, hour and table.</li>
      </ul>

      <h2>Going one step further: video</h2>
      <p>An interactive menu can still be a plain list. A video menu shows signature dishes as short muted clips, so guests see what they’re ordering. That’s what NomNom is built around. Read <a href="/blog/what-is-a-video-menu/">what a video menu is</a>, or compare <a href="/qr-code-menu/">NomNom’s QR code menu</a> with a PDF.</p>`,
    faq: [
      ['Is a PDF menu bad for restaurants?', 'Not always. It is quick to set up, but harder to read on a phone, harder to update, and can’t take orders. For a long or frequently changing menu, an interactive QR menu works better for guests and staff.'],
      ['Can I switch from a PDF menu without retyping everything?', 'Usually yes. Many systems, including NomNom, import menus from Excel, CSV or a Zomato listing.'],
    ],
    related: [['/qr-code-menu/', 'QR code menu'], ['/blog/how-to-create-a-qr-code-menu/', 'How to create a QR code menu'], ['/blog/what-is-a-video-menu/', 'What is a video menu?'], ['/demo/', 'Live demo']],
  },

  // ------------------------------------------------------------------------------------------------
  {
    slug: 'how-to-create-a-qr-code-menu',
    title: 'How to Create a QR Code Menu for Your Restaurant',
    seoTitle: 'How to Create a QR Code Menu for Your Restaurant (2026 Guide)',
    kicker: 'QR menus',
    description: 'How to create a QR code menu for your restaurant in India: choosing the type, preparing the menu, printing table QR codes and avoiding common mistakes.',
    lede: 'A QR code menu takes less work than most owners expect, as long as you do things in the right order. Here’s the process, plus the mistakes that make guests ask for the paper menu.',
    date: '2026-12-03',
    keywords: ['QR code menu for restaurants', 'contactless menu for restaurants', 'digital menu software India', 'QR code video menu'],
    body: `
      <h2>Step 1: Choose what the QR code opens</h2>
      <p>There are three common options:</p>
      <ul>
        <li><strong>A PDF</strong> of your printed menu. Fast to set up, awkward to read on a phone. See <a href="/blog/pdf-menu-vs-interactive-qr-menu/">PDF vs interactive menus</a>.</li>
        <li><strong>An interactive menu</strong>: a phone-friendly page with categories, search, filters and photos.</li>
        <li><strong>A video menu</strong>: an interactive menu where signature dishes play as short clips. <a href="/blog/what-is-a-video-menu/">What is a video menu?</a></li>
      </ul>
      <p>Whichever you choose, the QR code should point to a link that never changes, so you can update the menu without reprinting the codes.</p>

      <h2>Step 2: Prepare your menu</h2>
      <p>Get your items into one list with names, categories and prices. Then add what guests in India look for: veg, egg or non-veg marks, spice levels, sizes (half/full, 500 g/1 kg), and allergens. If your menu is already in your POS or on Zomato, export it rather than typing it again; NomNom imports Excel, CSV and Zomato links.</p>

      <h2>Step 3: Add photos, then clips</h2>
      <p>Pictures sell, but you don’t need them all on day one. Start with best sellers and visual dishes. For a video menu, start with 10–20 clips of your signature dishes, a few seconds each, shot on a phone in daylight.</p>

      <h2>Step 4: Set up your tables</h2>
      <p>Give each table its own code if you want table ordering, service requests or simply to know where guests are sitting. In NomNom you type your table numbers (“1-12” or “1-8, Patio 1”) and print ready-made A4 table cards, or download a PNG per table for your printer or designer.</p>
      ${phone('/assets/app-top.jpg', 'A NomNom QR menu opened from a table code', 'Each table code opens the menu already set to that table.')}

      <h2>Step 5: Print and place the codes well</h2>
      <ul>
        <li>Print the code at least about the size of a business card, on a matte surface so it doesn’t reflect light.</li>
        <li>Put a short line next to it: “Scan for the menu”, and the table number.</li>
        <li>Place it where guests look when they sit down: a table tent or a sticker near the edge, not under the cutlery.</li>
        <li>Test every code with an Android phone and an iPhone before guests arrive.</li>
      </ul>

      <h2>Step 6: Tell your team</h2>
      <p>Staff should be able to say “scan the code for the menu, it has videos of our dishes”, mark dishes sold out from their phone, and help a guest whose phone won’t scan. Keep a few printed menus for guests who prefer paper.</p>

      <h2>Common mistakes</h2>
      <ul>
        <li><strong>A huge PDF</strong> that takes ages on mobile data.</li>
        <li><strong>Codes that point to a file you later delete</strong>, breaking every table at once.</li>
        <li><strong>An out-of-date menu</strong>: prices that don’t match the bill, dishes that are finished.</li>
        <li><strong>No veg marks</strong>, so guests have to ask about every dish.</li>
        <li><strong>Making guests download an app</strong> or sign up just to see the menu.</li>
      </ul>`,
    faq: [
      ['Can I create a QR code menu for free?', 'You can link a QR code to a PDF of your menu for free, but it will be hard to read and update. Interactive and video menus usually come from a provider; NomNom starts with a free 30-day pilot.'],
      ['Do I have to reprint QR codes when the menu changes?', 'Not if the code points to a link that stays the same. With NomNom, you edit the menu in the dashboard and the same codes show the new menu.'],
      ['What size should a table QR code be?', 'Big enough to scan easily from a seated position: roughly business-card size or larger, printed sharp on a non-glossy surface.'],
    ],
    related: [['/qr-code-menu/', 'QR code menu'], ['/blog/pdf-menu-vs-interactive-qr-menu/', 'PDF vs interactive QR menu'], ['/blog/how-qr-table-ordering-works/', 'How QR table ordering works'], ['/restaurants/', 'Digital menu for restaurants']],
  },

  // ------------------------------------------------------------------------------------------------
  {
    slug: 'what-is-a-video-menu',
    title: 'What Is a Video Menu for Restaurants?',
    seoTitle: 'What Is a Video Menu for Restaurants? A Guide for Owners · NomNom',
    crumb: 'What is a video menu?',
    kicker: 'Video menus',
    description: 'A video menu shows every dish as a short clip when guests scan the table QR. How it differs from a PDF or photo QR menu, what to film, and how to set one up.',
    lede: 'A video menu is a digital menu that shows each dish as a short clip. Guests scan the QR code on their table and see the food move, sizzle and pour before they order, right in their phone’s browser.',
    date: '2026-11-27',
    modified: '2026-12-03',
    keywords: ['video menu for restaurants', 'QR code video menu', 'video menu software India', 'NomNom video menu'],
    body: `
      <h2>Why restaurants are moving from photos to video</h2>
      <p>Guests already choose where to eat by watching food on Instagram and YouTube. Then they sit down and get a PDF, a list of names, or a few photos that all look alike on a small screen. A video menu closes that gap: the same kind of clip that brought them in now helps them choose what to order.</p>
      <p>A few seconds of video shows things a photo can’t: the cheese pull, the steam off a dosa, the layers in a dessert as the spoon goes in, the pour of a cold coffee. Guests understand the portion and the texture, so they can order with more confidence instead of stopping at the one dish they already know.</p>
      ${clip('latte', 'A latte being poured, as it appears on a video menu', 'How a dish looks on a NomNom video menu: a short, muted, looping clip.')}

      <h2>Video menu vs PDF menu vs photo QR menu</h2>
      <p>All three open from a QR code on the table. What the guest sees next is very different.</p>
      <div class="compare"><table>
        <thead><tr><th scope="col"></th><th scope="col">PDF menu</th><th scope="col">Photo QR menu</th><th scope="col">Video menu</th></tr></thead>
        <tbody>
          <tr><th scope="row">What guests see</th><td data-label="PDF menu">A scanned copy of the printed menu</td><td data-label="Photo QR menu">Dish names with some photos</td><td data-label="Video menu" class="us">Each dish as a short clip, with price and description</td></tr>
          <tr><th scope="row">On a phone</th><td data-label="PDF menu">Pinch and zoom to read</td><td data-label="Photo QR menu">Scroll a list</td><td data-label="Video menu" class="us">Swipe like a feed; tap a dish for details</td></tr>
          <tr><th scope="row">Finding a dish</th><td data-label="PDF menu">Read every page</td><td data-label="Photo QR menu">Categories, sometimes search</td><td data-label="Video menu" class="us">Search plus filters (veg, non-veg, drinks, spicy)</td></tr>
          <tr><th scope="row">Changing a price or sold-out dish</th><td data-label="PDF menu">Redesign and re-upload the PDF</td><td data-label="Photo QR menu">Edit in a dashboard</td><td data-label="Video menu" class="us">Edit in a dashboard, live in seconds</td></tr>
          <tr><th scope="row">Pushing best sellers</th><td data-label="PDF menu">Not really</td><td data-label="Photo QR menu">A “bestseller” label</td><td data-label="Video menu" class="us">Rails like “Most loved” and “Chef’s recommendations”</td></tr>
          <tr><th scope="row">Ordering</th><td data-label="PDF menu">Call the waiter</td><td data-label="Photo QR menu">Sometimes</td><td data-label="Video menu" class="us">Optional table ordering or WhatsApp ordering</td></tr>
        </tbody>
      </table></div>

      <h2>How a video menu works for your guests</h2>
      <ol>
        <li><strong>Scan.</strong> The guest points their phone camera at the QR code on the table. No app to download.</li>
        <li><strong>Browse.</strong> The menu opens in the browser with clips playing silently as they scroll. Veg and non-veg marks, prices and descriptions sit with each dish.</li>
        <li><strong>Decide.</strong> Tapping a dish opens it full-size with ingredients, allergens and anything that pairs well.</li>
        <li><strong>Order.</strong> They call the waiter as usual, or, if you switch it on, order from the table or send the order on WhatsApp.</li>
      </ol>

      <h2>What to film (and what to skip)</h2>
      <p>You don’t need a production crew. A recent phone, good light and a clean table are enough. Start with <strong>10–20 dishes</strong>, not the whole menu:</p>
      <ul>
        <li><strong>Your best sellers</strong>, so guests who are unsure land on dishes you know work.</li>
        <li><strong>Your most visual dishes</strong>: anything that pours, melts, sizzles, stretches or gets cut open.</li>
        <li><strong>The dishes you want to sell more of</strong>: specials and new launches.</li>
        <li><strong>Drinks and desserts</strong>, which guests add on when they can see them.</li>
      </ul>
      <h3>Shooting tips</h3>
      <ul>
        <li>Shoot vertical, 3–8 seconds per dish, one dish per clip.</li>
        <li>Natural daylight from a window beats overhead tube lights.</li>
        <li>Show one moment of action: the pour, the cut, the first spoonful.</li>
        <li>Skip text, stickers and music. The menu adds the name and price, and clips play muted.</li>
        <li>Reels you already posted work too, trimmed to the part where the dish is the star.</li>
      </ul>
      <div class="note"><p>On NomNom, clips are compressed for phones when you upload them, and a photo shows first while the clip loads, so the menu stays quick even on a weak connection.</p></div>

      <h2>How to set up a video menu</h2>
      <ol>
        <li><strong>Bring your menu in.</strong> Import it from an Excel or CSV file or a Zomato page, instead of typing it again.</li>
        <li><strong>Add clips to your key dishes.</strong> Upload from your phone; dishes without a clip keep their photo.</li>
        <li><strong>Choose what to highlight.</strong> Mark best sellers, set up a “Most loved” rail and chef’s picks.</li>
        <li><strong>Print the table QR codes.</strong> Enter your table numbers and print a ready-made sheet. Each code opens the menu with the table number.</li>
        <li><strong>Keep it fresh.</strong> Change prices, mark a dish sold out or add a new special from the dashboard. Guests see it straight away.</li>
      </ol>
      <p>With NomNom, the pilot covers all of this: we set up your menu and first clips and your QR codes. See it working on a <a href="${MENU}?r=pink-apron" target="_blank" rel="noopener">live bakery menu</a>, or read about <a href="/video-menu/">NomNom’s video menu software</a>.</p>`,
    faq: [
      ['Is a video menu the same as a QR code menu?', 'A video menu is a kind of QR code menu. Guests still scan a QR code on the table, but instead of a PDF or a plain list, each dish is shown as a short muted clip with its price, description and veg or non-veg mark.'],
      ['Do guests need an app or good internet?', 'No app is needed: the menu opens in the phone’s browser. Clips are small (a few seconds, compressed for phones), and on a slow connection guests see the dish photo first while the clip loads.'],
      ['How many dishes need a video?', 'Not all of them. Start with 10–20 dishes: your best sellers, your most photogenic dishes and the ones you most want guests to order. Everything else can stay as a photo and be filmed later.'],
      ['Can we use the reels we already post on Instagram?', 'Yes, if they show one dish clearly. Trim each reel to the 3–8 seconds where the dish is the star, with no text overlays, and it works as a menu clip.'],
      ['What does a video menu cost?', 'It depends on the provider. NomNom costs ₹999 a month including GST, and starts with a free 30-day pilot where we set up your menu, clips and table QR codes, so you can see how guests use it before deciding.'],
    ],
    related: [['/video-menu/', 'Video menu software'], ['/blog/instagram-style-restaurant-menu/', 'Instagram-style menus'], ['/qr-code-menu/', 'QR code menu'], ['/demo/', 'Live demo']],
  },
];

export const POSTS = [...MORE_POSTS, ...BASE_POSTS];
