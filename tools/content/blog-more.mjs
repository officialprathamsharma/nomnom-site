// More blog posts, chosen from Google India autocomplete research (Dec 2026). Posts dated in the future are the
// publishing queue: the daily build publishes each one on its date. Keep facts checkable; no invented numbers.
import { srcset } from '../site.mjs';

const phone = (src, alt, caption) => `<figure><div class="phone"><img src="${src}"${srcset(src, '260px')} alt="${alt}" width="780" height="1688" loading="lazy" decoding="async"></div><figcaption>${caption}</figcaption></figure>`;
const clip = (name, alt, caption) => `<figure><div class="phone"><video data-src="/assets/clips/${name}.mp4" poster="/assets/clips/${name}.jpg" muted loop playsinline preload="none" aria-label="${alt}"></video></div><figcaption>${caption}</figcaption></figure>`;

export const MORE_POSTS = [
  // ================================================================ published 3 Dec 2026
  {
    slug: 'how-to-make-a-qr-code-for-your-menu',
    title: 'How to Make a QR Code for Your Menu Card (Free)',
    seoTitle: 'How to Make a QR Code for Your Menu Card (Free, Step by Step)',
    kicker: 'QR menus',
    description: 'How to make a QR code for your restaurant menu card for free: get a link for your menu, generate the code, print it the right size and test it. With a free generator.',
    lede: 'Making the QR code is the easy part: it takes a minute. Getting the link behind it right is what decides whether your QR menu keeps working. Here’s the whole process, free.',
    date: '2026-12-03',
    keywords: ['how to make qr code for menu card', 'menu qr code generator free', 'qr menu generator', 'qr code menu card'],
    ogShot: '/assets/app-top-600.jpg',
    body: `
      <h2>What a menu QR code actually is</h2>
      <p>A QR code is just a link in picture form. When a guest points their phone camera at it, the phone reads the link and opens it. So “making a QR code for your menu” is really two jobs:</p>
      <ol>
        <li><strong>Get your menu onto a web link</strong> that opens nicely on a phone.</li>
        <li><strong>Turn that link into a QR code</strong> and print it.</li>
      </ol>
      <p>Most problems with QR menus come from step 1, not step 2.</p>

      <h2>Step 1: Get a link for your menu</h2>
      <p>You have three common options, from quickest to best:</p>
      <h3>Option A: A PDF on Google Drive (free, quick, clunky)</h3>
      <p>Save your menu card as a PDF, upload it to Google Drive, and set sharing to “Anyone with the link can view”. Copy the link. It works, but guests have to pinch and zoom, and if you ever upload a new file instead of replacing the old one, the link changes and every printed code breaks.</p>
      <h3>Option B: A free menu website builder</h3>
      <p>Some tools let you type your menu into a simple web page for free. Check that the link stays the same when you edit, that it works without an app, and that the free plan doesn’t add ads or expire.</p>
      <h3>Option C: A proper digital menu (best for guests)</h3>
      <p>A digital menu made for phones (categories, search, veg filters, photos and, on NomNom, short dish videos) with a link that never changes. You edit dishes and prices in a dashboard; the QR code stays the same forever.</p>

      <h2>Step 2: Generate the QR code</h2>
      <p>Paste your link into a QR code generator and download the image. Our <a href="/qr-menu-generator/">free menu QR code generator</a> runs in your browser, needs no sign-up and adds no watermark. You can add a label like “Scan for the menu” and a table number, pick a colour, and download a PNG (for Word, Canva or WhatsApp) or an SVG (for printers and designers).</p>
      <div class="note"><p><strong>Watch out for “dynamic” QR codes on free plans.</strong> Some generators give you a code that points to <em>their</em> short link, which then redirects to your menu. If the free trial ends, the redirect can stop and your printed codes stop working. A plain (“static”) QR code that contains your own link never expires.</p></div>

      <h2>Step 3: Design the card around the code</h2>
      <ul>
        <li><strong>Say what it is:</strong> “Scan for the menu” in large text. Guests shouldn’t have to guess.</li>
        <li><strong>Add the table number</strong> if you’ll take orders or service requests by table.</li>
        <li><strong>Keep contrast high:</strong> a dark code on a white or light background. Avoid light-coloured codes and busy photos behind them.</li>
        <li><strong>Leave a white border</strong> (the “quiet zone”) around the code. Don’t crop it tight.</li>
        <li><strong>Add your logo nearby,</strong> not on top of the code.</li>
      </ul>

      <h2>Step 4: Print it the right size</h2>
      <p>For a table, print the code roughly business-card size or larger, so it scans easily from a seated position. On a wall or counter standee, go bigger: the further away guests stand, the larger it needs to be. Use matte paper or a matte laminate; gloss reflects overhead lights and makes scanning fail.</p>

      <h2>Step 5: Test before guests do</h2>
      <ol>
        <li>Scan with an Android phone and an iPhone, using just the camera app.</li>
        <li>Scan from where a guest would sit, in your actual restaurant lighting.</li>
        <li>Check the menu loads quickly on mobile data, not just your Wi-Fi.</li>
        <li>Make sure the right menu opens: lunch vs dinner, the right branch.</li>
      </ol>

      <h2>One code per table, or one for the whole restaurant?</h2>
      <p>One code for everyone is fine for a view-only menu. If you want guests to order from the table or call a waiter, each table needs its own code that carries the table number. NomNom’s dashboard makes these for you: type “1-12, Patio 1” and print a sheet of table cards.</p>
      ${phone('/assets/app-top.jpg', 'A NomNom menu opened from a table QR code, showing table 4', 'A table code opens the menu already set to that table.')}`,
    faq: [
      ['How can I make a QR code for my menu for free?', 'Put your menu on a public link (for example a PDF on Google Drive or a digital menu page), paste the link into a free QR code generator such as heynomnom.in/qr-menu-generator/, download the image and print it.'],
      ['Do menu QR codes expire?', 'A static QR code that contains your link directly never expires. Codes from some generators point to the generator’s own short link and can stop working if a free trial ends.'],
      ['Can I change my menu without changing the QR code?', 'Yes, if the code points to a menu page you can edit. With a PDF, replace the file at the same link rather than uploading a new one.'],
    ],
    related: [['/qr-menu-generator/', 'Free menu QR code generator'], ['/blog/how-to-create-a-qr-code-menu/', 'How to create a QR code menu'], ['/digital-menu-card/', 'Digital menu card'], ['/blog/online-menu-card-kaise-banaye/', 'Online menu card kaise banaye']],
    cta: { h2: 'Make the link behind your QR worth scanning', p: 'NomNom gives your QR code a menu with dish videos, veg filters and table ordering, for ₹999 a month including GST.' },
  },

  {
    slug: 'qr-menu-price-in-india',
    title: 'QR Menu Price in India: What a Digital Menu Costs',
    seoTitle: 'QR Menu Price in India: What a Digital Menu Really Costs (2026)',
    kicker: 'Pricing',
    description: 'What a QR menu or digital menu costs in India, what you pay for (setup, photos, ordering, POS), hidden costs to watch for, and what NomNom costs: ₹999/month incl. GST.',
    lede: 'Search “QR menu price” and you’ll find everything from free to expensive. The price only makes sense once you know what’s included. Here’s how to compare, and what NomNom costs.',
    date: '2026-12-03',
    keywords: ['qr menu price', 'qr menu cost', 'digital menu price', 'digital menu card price'],
    ogShot: '/assets/app-swiped-600.jpg',
    body: `
      <h2>The short answer</h2>
      <p>A QR menu in India can cost nothing (a PDF behind a free QR code), a monthly subscription (a digital menu platform), or come bundled with a POS or ordering system. <strong>NomNom costs ₹999 a month, including GST</strong>, after a free 30-day pilot, and includes the video menu, table QR codes, table ordering and the owner dashboard.</p>

      <h2>The four kinds of QR menu, by cost</h2>
      <div class="compare"><table>
        <thead><tr><th scope="col">Type</th><th scope="col">What you pay</th><th scope="col">What you get</th></tr></thead>
        <tbody>
          <tr><th scope="row">PDF + free QR code</th><td data-label="What you pay">Free (your time)</td><td data-label="What you get">Your printed menu on a phone. Hard to read and update; no ordering.</td></tr>
          <tr><th scope="row">Free digital menu plans</th><td data-label="What you pay">Free, with limits</td><td data-label="What you get">A basic menu page. Watch for ads, item limits, branding and expiring links.</td></tr>
          <tr><th scope="row">Digital menu subscription</th><td data-label="What you pay">Monthly or yearly fee</td><td data-label="What you get">A proper phone menu with photos, filters, instant updates and often ordering.</td></tr>
          <tr><th scope="row">POS or ordering bundles</th><td data-label="What you pay">Part of a larger system</td><td data-label="What you get">QR menu tied to billing. Useful if you’re changing POS anyway.</td></tr>
        </tbody>
      </table></div>

      <h2>What you’re really paying for</h2>
      <ul>
        <li><strong>Setup.</strong> Typing a 150-item menu, with categories, prices and veg marks, takes a day or more. Is import or setup included, or extra?</li>
        <li><strong>Photos and videos.</strong> Can you show dish photos and clips? Who prepares them? Are they compressed so the menu stays fast on mobile data?</li>
        <li><strong>Updates.</strong> Can you change prices and mark dishes sold out yourself, instantly, as often as you like?</li>
        <li><strong>Ordering.</strong> Is table ordering included, and how do orders reach the kitchen (screen, printer, POS)?</li>
        <li><strong>QR codes and table cards.</strong> One code, or one per table with the table number?</li>
        <li><strong>Insights.</strong> Can you see which dishes sell, by hour and by table?</li>
        <li><strong>GST.</strong> Is the price shown with or without 18% GST? NomNom’s ₹999 includes it.</li>
      </ul>

      <h2>Hidden costs to watch for</h2>
      <ul>
        <li><strong>Expiring QR codes.</strong> Some free tools use redirect links that stop when a trial ends, so you’d have to reprint every table card.</li>
        <li><strong>Per-item or per-photo limits</strong> that push you to a higher plan once your menu grows.</li>
        <li><strong>Transaction fees</strong> on orders, on top of the subscription.</li>
        <li><strong>Lock-in.</strong> Can you export your menu and order history if you leave? (In NomNom you can export the menu as a file and orders as CSV.)</li>
        <li><strong>Printing.</strong> Table tents, stickers or acrylic stands are a one-time cost whichever menu you choose.</li>
      </ul>

      <h2>Is ₹999 a month worth it?</h2>
      <p>Think of it against what it replaces and what it can add. It replaces reprinting menu cards every time a price changes. It can add sales when guests see dishes they would otherwise skip, especially desserts, drinks and specials, and when ordering more is a tap away rather than a wait for a waiter. The best way to judge is on your own guests, which is why NomNom starts with a free 30-day pilot: we set it up, you watch how guests use it, and Insights shows what sold.</p>
      ${phone('/assets/app-swiped.jpg', 'A NomNom menu with the Most loved rail of dish cards', 'What ₹999 a month gets your guests: a menu that shows the food.')}

      <h2>Questions to ask any provider</h2>
      <ol>
        <li>What exactly is included in the monthly price, with GST?</li>
        <li>Who sets up the menu, and how long does it take?</li>
        <li>Will my QR codes keep working if I change plans?</li>
        <li>How fast does the menu load on a 4G phone?</li>
        <li>Can I try it with real guests before paying?</li>
      </ol>`,
    faq: [
      ['What is the price of a QR menu in India?', 'It ranges from free (a PDF behind a free QR code) to monthly subscriptions for full digital menus with ordering. NomNom costs ₹999 a month including GST, after a free 30-day pilot.'],
      ['Is GST included in NomNom’s price?', 'Yes. NomNom costs ₹999 a month including GST.'],
      ['What does NomNom’s ₹999 a month include?', 'The video QR menu with your dishes, a QR code for every table, the owner dashboard for prices, sold-out dishes, photos and clips, table ordering and service requests, and orders and insights.'],
    ],
    related: [['/pricing/', 'NomNom pricing'], ['/blog/how-to-create-a-digital-menu-for-free/', 'Create a digital menu for free'], ['/digital-menu-card/', 'Digital menu card'], ['/qr-code-menu/', 'QR code menu']],
    cta: { h2: 'One plan. ₹999 a month.', p: 'Start with a free 30-day pilot. We set up your video menu, clips and table QR codes, then you decide.' },
  },

  {
    slug: 'online-menu-card-kaise-banaye',
    title: 'Online Menu Card Kaise Banaye: Step by Step Guide',
    seoTitle: 'Online Menu Card Kaise Banaye? Restaurant aur Café ke liye Guide',
    crumb: 'Online menu card kaise banaye',
    kicker: 'Hinglish guide',
    description: 'Online menu card kaise banaye: apne restaurant ya café ka digital menu card aur QR code banane ka aasaan tareeka, free aur paid options ke saath.',
    lede: 'Printed menu card mein har baar price badalne par naya card chhapwana padta hai. Online menu card mein aap phone se price badlo, aur har table par turant update. Yeh guide batata hai kaise.',
    date: '2026-12-03',
    keywords: ['online menu card kaise banaye', 'digital menu card', 'qr menu card', 'online menu card maker'],
    ogShot: '/assets/app-full.jpg',
    body: `
      <h2>Online menu card kya hota hai?</h2>
      <p>Online (ya digital) menu card aapka menu hai jo guest apne phone par kholta hai. Table par ek QR code hota hai; guest phone ka camera usse point karta hai aur menu browser mein khul jaata hai. Koi app download nahi karni padti.</p>
      <p>Iske fayde:</p>
      <ul>
        <li>Price ya dish badalni ho to <strong>reprint nahi</strong>, bas phone se edit.</li>
        <li>Jo dish khatam ho gayi, use <strong>“sold out”</strong> mark kar do.</li>
        <li>Har dish par <strong>veg / non-veg mark</strong> aur photo; NomNom par short video bhi.</li>
        <li>Chaho to guest <strong>table se hi order</strong> kar sakta hai.</li>
      </ul>

      <h2>Step 1: Apna menu ek list mein likho</h2>
      <p>Har item ka naam, category (jaise Starters, Main Course, Beverages) aur price. Agar aapka menu Excel, POS ya Zomato par pehle se hai, to wahi use karo: NomNom Excel, CSV aur Zomato link se menu import kar leta hai, dobara type karne ki zaroorat nahi.</p>

      <h2>Step 2: Details jodo jo guest poochte hain</h2>
      <ul>
        <li>Veg, egg ya non-veg</li>
        <li>Half / full, Small / Large, ya 500 g / 1 kg jaise sizes</li>
        <li>Spicy hai ya nahi, hot ya cold</li>
        <li>Allergens: dairy, gluten, nuts</li>
      </ul>

      <h2>Step 3: Photos aur videos</h2>
      <p>Shuru mein har dish ki photo zaroori nahi. Apni 10–20 sabse best-selling ya sabse sundar dikhne wali dishes se shuru karo. Phone se din ki roshni mein, ek dish ek clip, 3–8 second ka video kaafi hai. Instagram par jo reels daali hain, unka best hissa bhi kaam aata hai.</p>
      ${clip('pizza', 'Pizza slice hote hue, NomNom menu par', 'Ek chhota video wo dikhata hai jo photo nahi dikha sakti.')}

      <h2>Step 4: Menu ko online daalo</h2>
      <p>Teen tareeke hain:</p>
      <ol>
        <li><strong>PDF + Google Drive (free):</strong> menu ka PDF banao, Drive par upload karo, “Anyone with the link” on karo. Jaldi ho jaata hai, par phone par zoom karke padhna padta hai.</li>
        <li><strong>Free menu website:</strong> kuch tools free mein simple menu page dete hain. Dekh lo ki link kabhi badle nahi aur ads na aayein.</li>
        <li><strong>Digital menu platform:</strong> phone ke liye bana menu, search, veg filter, photos/videos aur ordering ke saath. NomNom ₹999 mahina (GST included) hai, aur shuru mein 30 din ka free pilot hota hai jisme setup hum karte hain.</li>
      </ol>

      <h2>Step 5: QR code banao aur print karo</h2>
      <p>Apne menu ka link hamare <a href="/qr-menu-generator/">free menu QR code generator</a> mein paste karo, “Scan for the menu” label aur table number jodo, aur PNG download karo. Print karte waqt:</p>
      <ul>
        <li>Code kam se kam visiting card jitna bada ho.</li>
        <li>Safed background par gehra (dark) code, matte paper par.</li>
        <li>Android aur iPhone dono se test karo, table par baith kar.</li>
      </ul>

      <h2>Step 6: Roz update karo</h2>
      <p>Online menu card ka asli fayda tabhi hai jab woh hamesha sahi ho. Har shift mein ek insaan ki zimmedari ho: jo khatam ho gaya use sold out karo, aaj ka special jodo, price sahi rakho.</p>
      ${phone('/assets/app-full.jpg', 'NomNom ka poora menu card phone par, categories aur veg marks ke saath', 'Phone par poora menu card: categories, prices aur veg marks.')}

      <h2>Kitna kharcha aata hai?</h2>
      <p>PDF wala tareeka free hai. Proper digital menu ke liye monthly fee lagti hai; NomNom ₹999 mahina hai, GST ke saath, jisme video menu, har table ka QR code, ordering aur owner dashboard shaamil hai. Detail ke liye padhein: <a href="/blog/qr-menu-price-in-india/">QR menu price in India</a>.</p>`,
    faq: [
      ['Online menu card kaise banaye free mein?', 'Menu ka PDF banakar Google Drive par “Anyone with the link” ke saath upload karo, link copy karo, aur free QR code generator (jaise heynomnom.in/qr-menu-generator/) se QR code banakar print karo.'],
      ['Kya guest ko app download karni padegi?', 'Nahi. Guest phone ke camera se QR scan karta hai aur menu browser mein khul jaata hai, Android aur iPhone dono par.'],
      ['NomNom ka online menu card kitne ka hai?', 'NomNom ₹999 mahina hai, GST ke saath. Shuruaat 30 din ke free pilot se hoti hai jisme menu, clips aur table QR codes hum set up karte hain.'],
    ],
    related: [['/digital-menu-card/', 'Digital menu card'], ['/qr-menu-generator/', 'Free QR menu generator'], ['/blog/how-to-make-a-qr-code-for-your-menu/', 'QR code for your menu card'], ['/pricing/', 'Pricing']],
    cta: { h2: 'Apna menu card online laao', p: 'NomNom aapke menu ko video menu banata hai, veg filter, search aur table ordering ke saath. ₹999 mahina, GST included.' },
  },

  {
    slug: 'fssai-veg-non-veg-symbols-on-menus',
    title: 'Veg and Non-Veg Symbols on Restaurant Menus: FSSAI Rules Explained',
    seoTitle: 'Veg & Non-Veg Symbols on Restaurant Menus: FSSAI Rules Explained',
    crumb: 'Veg and non-veg symbols on menus',
    kicker: 'Compliance',
    description: 'The FSSAI veg and non-veg symbols, what restaurant menus must show under the 2020 labelling and display rules (calories, allergens, veg marks), and how to show them on a digital menu.',
    lede: 'Indian diners look for the green and brown marks before anything else. Here’s what the FSSAI symbols are, which restaurants must also show calories and allergens on their menus, and how to do it on a QR menu.',
    date: '2026-12-03',
    keywords: ['veg non veg symbol', 'fssai menu rules', 'calorie display on menu india', 'restaurant menu card veg'],
    ogShot: '/assets/app-full.jpg',
    body: `
      <div class="note"><p>This is a plain-language summary for owners, not legal advice. Regulations change: check the current text on <a href="https://www.fssai.gov.in/" target="_blank" rel="noopener">fssai.gov.in</a> or ask your food safety consultant before relying on it.</p></div>

      <h2>The two symbols</h2>
      <p>Under the Food Safety and Standards (Labelling and Display) Regulations, 2020:</p>
      <ul>
        <li><strong>Vegetarian:</strong> a green filled circle inside a square with a green outline.</li>
        <li><strong>Non-vegetarian:</strong> a brown filled triangle inside a square with a brown outline.</li>
      </ul>
      <p>The non-veg mark used to be a brown circle. The triangle was brought in so the two marks differ by shape as well as colour, which helps people with colour blindness. You’ll still see the old circle on older menus and packs.</p>

      <h2>Which restaurants must show what on the menu</h2>
      <p>The 2020 regulations added display requirements for food service establishments. According to FSSAI’s published compendium and press material, the menu-display rules apply to food businesses that hold a <strong>central licence or have outlets at ten or more locations</strong>. Those businesses must show on their menu cards, boards or booklets:</p>
      <ul>
        <li>the <strong>calorie value</strong> (kcal per serving) of each dish,</li>
        <li><strong>allergen information</strong>,</li>
        <li>the <strong>veg / non-veg logo</strong>, and</li>
        <li>a reference statement that an average active adult needs about 2,000 kcal a day, though calorie needs vary.</li>
      </ul>
      <p>FSSAI has also clarified that restaurants have flexibility in <em>how</em> they show this: on menu cards, boards or other display formats. Smaller, state-licensed restaurants with fewer than ten outlets aren’t covered by the calorie-display requirement, but showing veg marks is simply good practice: it’s the first thing many Indian guests check.</p>
      <p>Sources: FSSAI’s <a href="https://www.fssai.gov.in/upload/uploadfiles/files/Compendium_Labelling_Display_04_01_2022.pdf" target="_blank" rel="noopener">Labelling and Display compendium</a>, the <a href="https://mail.fssai.gov.in/upload/uploadfiles/files/FAQ_Labelling_Display_01_11_2023.pdf" target="_blank" rel="noopener">FSSAI FAQ on labelling and display</a>, and FSSAI’s <a href="https://mail.fssai.gov.in/upload/media/FSSAI_News_Outlets_FNB_08_09_2020.pdf" target="_blank" rel="noopener">2020 note on food outlets</a>.</p>

      <h2>Good practice for every menu</h2>
      <ul>
        <li><strong>Mark every dish,</strong> including drinks and desserts that contain egg or gelatine.</li>
        <li><strong>Put the mark next to the dish name,</strong> not in a legend at the bottom of the page.</li>
        <li><strong>Mark egg separately</strong> if you can. Many vegetarian guests avoid egg; “contains egg” saves a question.</li>
        <li><strong>Be careful with shared fryers and gravies.</strong> If a “veg” dish shares oil or a base with non-veg items, say so.</li>
        <li><strong>List common allergens</strong> (milk, nuts, gluten, soy) on dishes that contain them, and invite guests to tell staff about allergies.</li>
      </ul>

      <h2>Showing this on a digital menu</h2>
      <p>A QR menu makes these marks easier to use, not just to show. On NomNom, every dish carries a veg, egg or non-veg mark; guests can filter to vegetarian, vegan or no-egg in one tap; and each dish can show calories (kcal) and allergens, with an allergy note at the bottom of the dish page.</p>
      ${phone('/assets/app-dish.jpg', 'A NomNom dish page with a vegetarian mark, calories and an allergen note', 'Diet mark, kcal and allergens on a NomNom dish page.')}
      <p>If your restaurant is covered by the calorie-display rules, add kcal and allergens to every dish in the dashboard. Because the menu is digital, you can fix a mistake for every table in seconds instead of reprinting.</p>`,
    faq: [
      ['What is the FSSAI non-veg symbol?', 'Under the FSS (Labelling and Display) Regulations, 2020, the non-vegetarian symbol is a brown filled triangle inside a square with a brown outline. It replaced the older brown circle.'],
      ['What is the FSSAI veg symbol?', 'A green filled circle inside a square with a green outline.'],
      ['Do all restaurants have to show calories on the menu?', 'According to FSSAI, the calorie, allergen and veg/non-veg display requirements for menus apply to food service businesses with a central licence or outlets at ten or more locations. Check the current regulations for your business.'],
    ],
    related: [['/qr-code-menu/', 'QR code menu'], ['/menu-management/', 'Menu management'], ['/blog/how-to-digitise-your-cafe-menu/', 'Digitise your café menu'], ['/digital-menu-card/', 'Digital menu card']],
  },

  // ================================================================ queue: Mondays and Thursdays
  {
    slug: 'best-qr-menu-for-restaurants-india',
    title: 'How to Choose the Best QR Menu for Your Restaurant in India',
    seoTitle: 'Best QR Menu for Restaurants in India: How to Choose (Checklist)',
    kicker: 'Buying guide',
    description: 'How to choose the best QR menu for your restaurant in India: a 12-point checklist covering speed, veg marks, ordering, updates, QR codes, pricing with GST and lock-in.',
    lede: 'There are dozens of QR menu providers in India. Rather than a ranked list that’s out of date next month, here’s the checklist we’d use to choose one, including where NomNom fits and where it doesn’t.',
    date: '2026-12-07',
    keywords: ['best qr menu for restaurants', 'best qr menu for restaurants india', 'best qr code menu app'],
    body: `
      <h2>Start with what you need</h2>
      <p>Answer three questions first. They rule out half the options.</p>
      <ol>
        <li><strong>View-only or ordering?</strong> Do you want guests to order from the table now, or later?</li>
        <li><strong>What runs your billing?</strong> If you’re happy with your POS, you need a menu that fits around it. If you’re replacing the POS anyway, a bundle may make sense.</li>
        <li><strong>How much do you want to sell from the menu?</strong> If the menu is just a list, any tool works. If you want guests to notice signature dishes, desserts and drinks, look at how the menu shows food.</li>
      </ol>

      <h2>The 12-point checklist</h2>
      <h3>For guests</h3>
      <ol>
        <li><strong>Opens without an app,</strong> straight from the phone camera.</li>
        <li><strong>Fast on 4G,</strong> not just on your Wi-Fi. Test it on mobile data at a table.</li>
        <li><strong>Easy to read:</strong> large text, one column, prices visible without tapping.</li>
        <li><strong>Veg, egg and non-veg marks</strong> on every dish, with a veg filter.</li>
        <li><strong>Search and categories</strong> that work for a long menu.</li>
        <li><strong>Shows the food:</strong> photos at least; short videos if you want dishes to sell themselves.</li>
      </ol>
      <h3>For you and your team</h3>
      <ol start="7">
        <li><strong>Instant updates:</strong> prices and sold-out dishes changed from a phone, live in seconds.</li>
        <li><strong>Import:</strong> from Excel, CSV or your Zomato listing, so setup doesn’t take days.</li>
        <li><strong>Table QR codes:</strong> one per table with the table number, printable as cards.</li>
        <li><strong>Orders that reach the kitchen</strong> reliably: a live screen that alerts staff, and printable tickets.</li>
        <li><strong>Insights:</strong> what sells, when and at which tables.</li>
        <li><strong>Fair terms:</strong> clear price with GST, no expiring QR codes, and export if you leave.</li>
      </ol>

      <h2>How to test before you pay</h2>
      <ul>
        <li>Open a live menu from each provider on your own phone, on mobile data.</li>
        <li>Ask for a trial or pilot with your own menu and real guests.</li>
        <li>Time how long it takes to change a price and mark a dish sold out.</li>
        <li>Place a test order and see how it reaches your counter.</li>
      </ul>

      <h2>Where NomNom fits, honestly</h2>
      <p><strong>NomNom is a good fit if</strong> you want a menu that sells: signature dishes as short videos, a “Most loved” rail, veg filters and plain-language search, with optional table ordering, for ₹999 a month including GST.</p>
      <p><strong>NomNom may not be the right fit yet if</strong> you need orders to flow straight into your POS automatically. Today staff tick “Entered in POS” after punching orders in, and orders export as CSV; direct POS sync is on our roadmap. NomNom also doesn’t take payments on the menu: guests pay at the counter as usual.</p>
      ${phone('/assets/app-swiped.jpg', 'A NomNom menu with video dish cards and veg filters', 'Try a live NomNom menu on your phone and compare.')}
      <p>See it for yourself on the <a href="/demo/">live demo</a>, then compare with the others you’re considering.</p>`,
    faq: [
      ['What is the best QR menu for restaurants in India?', 'The best one depends on whether you need ordering, how it fits your POS, and how much you want the menu to sell. Check speed on 4G, veg marks, instant updates, table QR codes, order handling, insights and fair terms, and test with real guests before paying.'],
      ['Does NomNom connect directly to POS systems?', 'Not yet. Staff mark orders as entered in the POS, and orders can be exported as CSV. Direct POS sync is on NomNom’s roadmap.'],
    ],
    related: [['/qr-code-menu/', 'NomNom QR menu'], ['/blog/qr-menu-price-in-india/', 'QR menu price in India'], ['/demo/', 'Live demo'], ['/pricing/', 'Pricing']],
  },

  {
    slug: 'qr-ordering-system-for-restaurants',
    title: 'QR Ordering System for Restaurants: Is It Worth It?',
    seoTitle: 'QR Ordering System for Restaurants: Pros, Cons and Setup',
    kicker: 'Table ordering',
    description: 'Is a QR ordering system worth it for your restaurant? The real pros and cons, what it changes for staff and guests, costs to consider, and how to roll it out.',
    lede: 'A QR ordering system lets guests order from their table by scanning a code. It can speed up service and lift orders, but it isn’t right for every restaurant on day one. Here’s an honest look.',
    date: '2026-12-10',
    keywords: ['qr ordering system for restaurants', 'qr code ordering system', 'table ordering system', 'scan and order system'],
    body: `
      <h2>What a QR ordering system does</h2>
      <p>Each table gets a QR code. Guests scan it, browse the menu on their phone, add dishes and place the order. It lands on a screen at your counter or kitchen with the table number, and staff prepare and serve it. Payment usually stays as it is: at the counter or when the bill comes. For the step-by-step version, read <a href="/blog/how-qr-table-ordering-works/">how QR table ordering works</a>.</p>

      <h2>The upsides</h2>
      <ul>
        <li><strong>No waiting to order.</strong> Guests order when they’re ready, not when a waiter is free. Busy evenings feel calmer.</li>
        <li><strong>Easier second orders.</strong> Another drink or a dessert is a tap away, which tends to add items that would otherwise be skipped.</li>
        <li><strong>Fewer mistakes.</strong> The order is exactly what the guest chose, including notes like “less spicy”.</li>
        <li><strong>Staff time goes to hospitality:</strong> serving, recommending and clearing tables, instead of writing orders and walking them to the kitchen.</li>
        <li><strong>Better data.</strong> You see what sells, by hour and by table.</li>
      </ul>

      <h2>The downsides (and how to handle them)</h2>
      <ul>
        <li><strong>Some guests prefer a person.</strong> Keep table service available. QR ordering is an option, not a wall.</li>
        <li><strong>Another screen to watch.</strong> Someone has to own the order screen each shift. Good systems ring until an order is accepted.</li>
        <li><strong>POS double entry</strong> if the system doesn’t connect to your billing. Agree who punches orders in and use a checkbox so none are missed.</li>
        <li><strong>Phones and networks.</strong> A heavy menu on weak mobile data frustrates guests. Choose a fast, light menu and offer guest Wi-Fi.</li>
        <li><strong>Misuse worries.</strong> Pick a system that checks orders on the server: prices from your menu, sold-out dishes refused, limits per table.</li>
      </ul>

      <h2>Is it right for your restaurant?</h2>
      <div class="compare"><table>
        <thead><tr><th scope="col">Likely a good fit</th><th scope="col">Start view-only first</th></tr></thead>
        <tbody>
          <tr><td>Busy cafés and casual dining with frequent add-on orders</td><td>Fine dining where ordering is part of the service</td></tr>
          <tr><td>Large floors where guests wait to catch staff</td><td>Very small places where the owner takes every order</td></tr>
          <tr><td>Rooftops, patios and outdoor seating</td><td>Teams not yet comfortable with a dashboard</td></tr>
        </tbody>
      </table></div>

      <h2>What it costs</h2>
      <p>Costs come from the subscription, any per-order fees, printing table cards and staff time to learn it. NomNom includes table ordering in its ₹999 a month (GST included). More on comparing providers: <a href="/blog/qr-menu-price-in-india/">QR menu price in India</a>.</p>

      <h2>A simple rollout plan</h2>
      <ol>
        <li><strong>Week 1:</strong> run the QR menu view-only. Staff and regulars get used to it.</li>
        <li><strong>Week 2:</strong> switch ordering on for quieter hours. One person owns the order screen.</li>
        <li><strong>Week 3:</strong> turn it on all day; staff tell every table “you can order from the QR any time”.</li>
        <li><strong>Week 4:</strong> check Insights: average order, items per order, busiest hours. Adjust.</li>
      </ol>
      ${phone('/assets/app-dish.jpg', 'A NomNom dish page on table 4 with pairing suggestions', 'Suggestions on the dish page make the second order easy.')}`,
    faq: [
      ['Is a QR ordering system worth it for small restaurants?', 'It helps most where guests often wait to order or add items later. Very small places can start with a view-only QR menu and switch ordering on when it would save time.'],
      ['Do guests pay through NomNom’s QR ordering?', 'No. Guests order from the menu and pay at the counter or when the bill comes, as they do today.'],
    ],
    related: [['/qr-table-ordering/', 'NomNom QR table ordering'], ['/blog/how-qr-table-ordering-works/', 'How QR table ordering works'], ['/pricing/', 'Pricing'], ['/demo/', 'Live demo']],
  },

  {
    slug: 'restaurant-menu-video-tv-vs-qr',
    title: 'Restaurant Menu Videos: TV Menu Boards vs QR Video Menus',
    seoTitle: 'Restaurant Menu Video: TV Menu Boards vs QR Video Menus',
    kicker: 'Video menus',
    description: 'Video menus come in two kinds: TV menu boards on the wall and QR video menus on guests’ phones. How they differ, what each costs to run, and which suits your restaurant.',
    lede: 'Search “video menu” and you’ll see animated TV menu boards. That’s one kind. The other plays on every guest’s phone at the table. They solve different problems.',
    date: '2026-12-14',
    keywords: ['restaurant menu video', 'video menu board', 'video menu restaurant', 'digital menu board for restaurant'],
    body: `
      <h2>Two kinds of video menu</h2>
      <p><strong>TV menu boards</strong> (digital signage) are screens on the wall above a counter, playing animated menus and food clips. <strong>QR video menus</strong> open on guests’ own phones from a QR code on the table, with each dish shown as a short clip.</p>

      <h2>Side by side</h2>
      <div class="compare"><table>
        <thead><tr><th scope="col"></th><th scope="col">TV menu board</th><th scope="col">QR video menu</th></tr></thead>
        <tbody>
          <tr><th scope="row">Best for</th><td data-label="TV menu board">Counters and quick service, where guests order standing</td><td data-label="QR video menu" class="us">Dine-in tables, cafés, rooftops</td></tr>
          <tr><th scope="row">What guests see</th><td data-label="TV menu board">The same screen for everyone, from a distance</td><td data-label="QR video menu" class="us">The whole menu in their hand, at their own pace</td></tr>
          <tr><th scope="row">Hardware</th><td data-label="TV menu board">TVs, mounts, a media player, power and wiring</td><td data-label="QR video menu" class="us">Printed table cards; guests bring the phones</td></tr>
          <tr><th scope="row">How many dishes</th><td data-label="TV menu board">A few highlights per screen</td><td data-label="QR video menu" class="us">The full menu, with clips on signature dishes</td></tr>
          <tr><th scope="row">Finding a dish</th><td data-label="TV menu board">Wait for the slide to come round</td><td data-label="QR video menu" class="us">Search, filters, categories</td></tr>
          <tr><th scope="row">Ordering</th><td data-label="TV menu board">At the counter</td><td data-label="QR video menu" class="us">Optional ordering from the table</td></tr>
        </tbody>
      </table></div>

      <h2>When a TV menu board makes sense</h2>
      <p>If guests order at a counter, a wall screen is in their line of sight while they queue. Keep text large, limit motion to a few hero dishes, and make sure prices are readable from the back of the queue.</p>

      <h2>When a QR video menu makes sense</h2>
      <p>At a table, guests decide on their phone, not by looking at the wall. A QR video menu shows them the dish at exactly that moment: the pour, the stretch, the layers of a dessert. It also works for long menus, because guests can search and filter instead of waiting for slides.</p>
      ${clip('cappuccino', 'A cappuccino pour on a NomNom QR video menu', 'On a QR video menu, each dish has its own short clip.')}

      <h2>Making the clips (same for both)</h2>
      <ul>
        <li>One dish per clip, 3–8 seconds, one moment of action.</li>
        <li>Daylight, a steady phone, a clean background.</li>
        <li>No text on the clip: the menu adds the name and price.</li>
        <li>Reuse your best Instagram reels, trimmed to the dish.</li>
      </ul>
      <p>Many cafés use both: a wall screen at the counter, and a QR video menu at the tables. Read more about <a href="/video-menu/">NomNom’s QR video menu</a>.</p>`,
    faq: [
      ['What is a video menu board?', 'A video menu board is a TV or digital screen, usually above a counter, that shows the menu with animations and food clips. It suits counter ordering.'],
      ['What is a QR video menu?', 'A QR video menu opens on a guest’s phone when they scan the table QR code. Dishes are shown as short muted clips with prices, veg marks and optional ordering.'],
    ],
    related: [['/video-menu/', 'Video menu software'], ['/blog/what-is-a-video-menu/', 'What is a video menu?'], ['/blog/instagram-style-restaurant-menu/', 'Instagram-style menus'], ['/demo/', 'Live demo']],
  },

  {
    slug: 'zomato-menu-to-qr-menu',
    title: 'How to Turn Your Zomato Menu into a QR Menu',
    seoTitle: 'How to Turn Your Zomato Menu into a QR Menu for Your Tables',
    kicker: 'QR menus',
    description: 'Your menu is already on Zomato. Here’s how to turn that listing into a QR menu for dine-in guests without retyping it, and what to fix before you print the QR codes.',
    lede: 'Most restaurants already keep an up-to-date menu on Zomato. That’s the fastest starting point for a dine-in QR menu, as long as you tidy a few things first.',
    date: '2026-12-17',
    keywords: ['zomato menu', 'zomato menu to qr code', 'qr menu for restaurants india'],
    body: `
      <h2>Why not just link the QR to Zomato?</h2>
      <p>It’s tempting to print a QR code that opens your Zomato page. For dine-in, it has drawbacks: guests land on a delivery app with delivery prices and offers, other restaurants are a tap away, and you can’t take table orders or highlight dishes your way. A dine-in menu should be yours.</p>

      <h2>Step 1: Import the item list</h2>
      <p>With NomNom, paste your Zomato menu link into Items → Import, and the item list comes in with names, categories and prices. You can also import an Excel or CSV export from your POS instead. Choose <strong>Add</strong> to merge with dishes you already have (keeping their photos), or <strong>Replace</strong> to start fresh.</p>

      <h2>Step 2: Fix dine-in prices</h2>
      <p>Delivery prices are often different from dine-in prices. Go through the list and set the prices you charge at the table.</p>

      <h2>Step 3: Tidy the categories</h2>
      <p>Delivery menus collect odd categories over time (“Recommended”, “Combos for 2”, festival specials). For dine-in, group dishes the way guests think: starters, mains, breads, desserts, hot and cold drinks. Remove delivery-only packs.</p>

      <h2>Step 4: Add what Zomato doesn’t show your way</h2>
      <ul>
        <li><strong>Veg, egg and non-veg marks</strong> on every dish (check the imported ones).</li>
        <li><strong>Sizes:</strong> half/full, Small/Large, 500 g/1 kg.</li>
        <li><strong>Spice, prep time, allergens</strong> where useful.</li>
        <li><strong>Your best photos and short clips</strong> of signature dishes.</li>
        <li><strong>Featured rails:</strong> “Most loved”, “Chef’s recommendations”.</li>
      </ul>
      ${phone('/assets/app-full.jpg', 'A NomNom dine-in menu with categories and veg marks', 'A dine-in menu organised the way guests at the table think.')}

      <h2>Step 5: Print table QR codes</h2>
      <p>Type your table numbers and print the cards. Each code opens your menu with its table number, ready for orders and service requests if you switch them on.</p>

      <h2>Step 6: Keep both menus in sync</h2>
      <p>When you add a dish or change a price on Zomato, change it in NomNom too (or the other way round). Pick one day a week to check both match.</p>`,
    faq: [
      ['Can NomNom import my menu from Zomato?', 'Yes. Paste your Zomato menu link in the dashboard’s import and the item list comes in, with names, categories and prices. Excel and CSV imports work too.'],
      ['Should my table QR code open my Zomato page?', 'It’s better to use your own dine-in menu: guests see dine-in prices and your highlights, can order from the table, and aren’t shown other restaurants.'],
    ],
    related: [['/menu-management/', 'Menu management'], ['/qr-code-menu/', 'QR code menu'], ['/blog/how-to-digitise-your-cafe-menu/', 'Digitise your café menu'], ['/pricing/', 'Pricing']],
  },

  {
    slug: 'increase-average-order-value-cafe',
    title: '7 Ways to Increase Average Order Value in Cafés',
    seoTitle: '7 Ways to Increase Average Order Value in Your Café',
    kicker: 'Growth',
    description: 'Seven practical ways cafés can increase average order value without pushy upselling: pairings, sizes, desserts in motion, bestsellers up front, easy second orders and measuring.',
    lede: 'Getting more guests is expensive. Getting each table to add one more thing is not. Seven practical ways cafés raise average order value, without making guests feel sold to.',
    date: '2026-12-21',
    keywords: ['increase average order value cafe', 'cafe menu ideas', 'restaurant upselling'],
    body: `
      <h2>1. Suggest a pairing at the moment of choice</h2>
      <p>The best time to suggest a cookie is while the guest is looking at their coffee. On a NomNom menu, every dish page has a “Goes well with” section, so the pairing appears exactly then. On paper, put a one-line pairing under your signature drinks.</p>

      <h2>2. Make sizes easy to compare</h2>
      <p>Show Regular and Large side by side with both prices, and cakes as 500 g and 1 kg. When the step up is clear and fair, many guests take it without being asked.</p>

      <h2>3. Show desserts and bakes, don’t list them</h2>
      <p>Desserts are rarely planned; they’re chosen when they look irresistible. A short clip of a brownie cut open, or a cheesecake slice, does more than a line of text. Put them where guests will see them, not on the last page.</p>
      ${clip('latte', 'A latte pour clip on a café menu', 'Drinks and desserts in motion get noticed.')}

      <h2>4. Put proven favourites first</h2>
      <p>Guests who don’t know what to order often pick the safest, cheapest item. A “Most loved” rail at the top of the menu steers them towards dishes that work, which are often your signature, higher-value items.</p>

      <h2>5. Bundle sensibly</h2>
      <p>A coffee-and-bake combo or a brunch set, priced honestly, makes a bigger order feel like a good deal. Keep bundles few and obvious.</p>

      <h2>6. Make the second order effortless</h2>
      <p>The second coffee often doesn’t happen because nobody came by to ask. With QR table ordering, adding one more thing is a tap from the same menu, and staff can still offer it in person.</p>

      <h2>7. Measure, then change one thing at a time</h2>
      <p>Note your average order value for a normal fortnight. Change one thing (pairings, a dessert clip, a combo), then compare the next fortnight. NomNom’s Insights shows average order, top items and items nobody ordered, so you can see what worked.</p>

      <h2>What not to do</h2>
      <ul>
        <li>Don’t hide prices or make the cheapest option hard to find. Guests notice and don’t come back.</li>
        <li>Don’t flood the menu with badges and “special” labels. If everything is special, nothing is.</li>
        <li>Don’t let staff push hard. Suggestion works; pressure doesn’t.</li>
      </ul>`,
    faq: [
      ['How can a café increase its average order value?', 'Suggest pairings when guests choose a drink, show sizes side by side, make desserts visible (ideally in motion), put favourites first, offer simple bundles, make second orders easy, and measure each change.'],
    ],
    related: [['/digital-menu-for-cafes/', 'Digital menu for cafés'], ['/blog/showcase-signature-dishes-and-bestsellers/', 'Showcase signature dishes'], ['/qr-table-ordering/', 'QR table ordering'], ['/demo/', 'Live demo']],
  },

  {
    slug: 'how-to-create-a-digital-menu-for-free',
    title: 'How to Create a Digital Menu for Free (and When It’s Worth Paying)',
    seoTitle: 'How to Create a Digital Menu for Free (and When to Pay)',
    kicker: 'Digital menus',
    description: 'Three free ways to create a digital menu for your restaurant with a QR code, their limits, and the signs it’s time to move to a paid digital menu.',
    lede: 'You can have a digital menu on your tables today without spending anything. Here are three free ways to do it, what each one can’t do, and when paying for a proper one starts to make sense.',
    date: '2026-12-24',
    keywords: ['how to create digital menu for free', 'free qr menu', 'digital menu for free', 'free qr menu for restaurants'],
    body: `
      <h2>Free option 1: PDF on Google Drive</h2>
      <ol>
        <li>Export your menu card as a PDF (from Canva, Word or your designer).</li>
        <li>Upload it to Google Drive and set sharing to “Anyone with the link can view”.</li>
        <li>Copy the link and make a QR code with our <a href="/qr-menu-generator/">free menu QR code generator</a>.</li>
      </ol>
      <p><strong>Limits:</strong> hard to read on a phone, slow to open if the file is large, and if you upload a new file instead of replacing the old one, the link changes and your printed codes break.</p>

      <h2>Free option 2: A Google Doc or Sheet</h2>
      <p>Type the menu into a Google Doc, publish it to the web (File → Share → Publish to web) and use that link. Easier to update than a PDF, but plain to look at, with no photos laid out well and no filters.</p>

      <h2>Free option 3: Free plans of menu builders</h2>
      <p>Several digital menu tools have free plans. Check for ads, item or photo limits, their branding, and whether the QR code points to your link or to a redirect that might stop working later.</p>

      <h2>Make the free version as good as possible</h2>
      <ul>
        <li>Use a large font and one column, so guests don’t have to zoom.</li>
        <li>Keep the file small (compress images) so it opens fast on mobile data.</li>
        <li>Mark veg, egg and non-veg on every dish.</li>
        <li>Replace the file at the same link when you update.</li>
      </ul>

      <h2>Signs it’s time to pay</h2>
      <ul>
        <li>You change prices or specials often and the PDF is always out of date.</li>
        <li>Guests keep asking staff for a printed menu because the PDF is hard to read.</li>
        <li>You want guests to order from the table or call a waiter from the menu.</li>
        <li>You want your signature dishes to sell themselves with photos and videos.</li>
        <li>You want to know which dishes sell and which never do.</li>
      </ul>
      <p>When those start to matter, a paid digital menu pays for itself in reprints saved and orders added. NomNom costs ₹999 a month including GST, and starts with a free 30-day pilot where we set it up for you.</p>
      ${phone('/assets/app-sheet.jpg', 'A NomNom dish page with a cappuccino video and price', 'What a paid digital menu adds: the dish in motion, with every detail.')}`,
    faq: [
      ['Can I create a digital menu for free?', 'Yes. Upload a PDF of your menu to Google Drive with link sharing on, or publish a Google Doc, then make a QR code for the link with a free generator. Free options are harder to read and update and can’t take orders.'],
      ['When should a restaurant pay for a digital menu?', 'When prices change often, guests struggle with the PDF, you want table ordering, you want photos and videos to sell dishes, or you want to know what sells.'],
    ],
    related: [['/qr-menu-generator/', 'Free QR menu generator'], ['/blog/qr-menu-price-in-india/', 'QR menu price in India'], ['/digital-menu-card/', 'Digital menu card'], ['/pricing/', 'Pricing']],
  },
];
