ASANTE EATERY — WEBSITE PROTOTYPE
=================================

HOW TO OPEN
1. Extract the ZIP folder.
2. Open index.html in Chrome, Edge, Firefox or another modern browser.
3. Internet is needed for the Google Fonts; all page code and food images are local.

WHAT'S INCLUDED
- Mobile-first responsive one-page website
- Hero, menu, specials, delivery areas, WhatsApp order form and footer
- Animated menu slideshow with next/previous controls and dish selectors
- About the business section and more prominent Instagram / Facebook links
- Custom Asante emblem in assets/asante-emblem.svg
- Subtle scroll reveals, responsive image motion and reduced-motion support
- Floating WhatsApp order shortcut
- WhatsApp order form that creates a pre-filled message
- Supplied food photos stored in /assets
- Keyboard focus styles and reduced-motion support

EDIT MENU ITEMS AND PRICES
Open script.js. At the top, find MENU_ITEMS.
Each menu item has:
- name: displayed item name
- price: displayed pricing text (currently ASK FOR PRICE)
- description: short menu description
- image: path to its photo in /assets
- alt: accessible image description

To add a menu item, copy one object and edit its fields.
To remove an item, delete its object from the array.
To change the pricing text to a confirmed price, replace ASK FOR PRICE with the price, e.g. R185.
Keep commas between objects and keep image paths accurate.

CHANGE BRAND COLOURS
Open styles.css. At the top, edit the variables inside :root:
--ink       dark brand colour
--ink-deep  darkest brand colour
--cream     warm section background
--paper     main page background
--accent    highlight / button colour
--accent-bright lighter highlight colour
--muted     supporting text colour
The page uses an editable ocean-green, warm-cream and amber palette.

IMAGES
All supplied ZIP images are copied into /assets. The menu carousel uses enhanced, transparent-background WebP cutouts in menu-ad-*.webp; the original supplied photos are retained. Menu image assignments are in script.js. The custom emblem is the local SVG assets/asante-emblem.svg.
To replace a menu photo, add the new image to /assets and update that item's image path.
The additional supplied images image.png and 2.png are retained in /assets.

BUSINESS DETAILS USED
- Asante Eatery
- CE1, Vanderbijlpark
- WhatsApp: 068 231 1109 (https://wa.me/27682311109)
- Instagram: @asante_eatery
- Facebook: Asante Eatery
- Delivery areas: Vanderbijlpark, Sharpeville, Bedworth Park, Vereeniging, Bophelong

OWNER CONFIRMATION STILL REQUIRED
- Owner approval of the new logo and brand colours
- Confirmed prices and menu names/descriptions
- Opening hours
- Confirm current combo/special offers
- Confirm Facebook page URL (the prototype currently links to Facebook search for the business name)
- Confirm which larger platters are available and their serving sizes

PROTOTYPE NOTICE
This is a front-end presentation prototype only. It does not have a database,
admin dashboard, payment processing, stock control or order management system.
WhatsApp is used to send the order details; the business must reply to confirm.
All R000 values are placeholders, not real selling prices.
