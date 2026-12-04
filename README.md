# Luhubraiding — landing page

A one-page site for Luhubraiding, built with Next.js 15 (App Router), TypeScript and Tailwind CSS v4. The look comes from the Sage design system: linen, moss, sage, sand and stone; Raleway for text; a high-contrast serif for the wordmark; square corners; a frosted floating nav.

## Run it

```bash
npm install
npm run dev                  # http://localhost:3000
```

## How bookings work

Every "Book appointment" button opens the booking modal. When the visitor submits it, the browser checks the answers and builds the booking as a plain text message. There is no server step.

The visitor then sees **Open Messages**. It's an `sms:` link that opens their phone's default messaging app with the booking already typed to the studio's number (`site.contact.phone` in `src/config/site.ts`), and they press send. The owner sees the customer's own number, so they can reply directly. On a computer, the modal also shows the number so the visitor can text it from their phone.

## Things to fill in before launch

- **Photos:** the brand photos are in `public/images/`, named `luhubraiding-<style>.jpg`. To swap a photo, add the new file there and change its `src` in `src/config/media.ts` (for page sections) or `src/config/services.ts` (for style cards).
- **Prices:** set `priceFrom` for each style in `src/config/services.ts`. That list also drives the booking form.
- **Contact details, hours and socials:** set these in `src/config/site.ts`. Bookings are texted to `contact.phone`; keep `contact.phoneDisplay` in step with it. Each social link stays hidden until its URL is set.
- **Sizes and lengths:** edit these in `src/features/booking/domain/options.ts`.
- **Display font:** Bilagike, the brand serif, isn't bundled. The wordmark uses Bodoni Moda until it is. Add the font files with `next/font/local` and point `--font-display` at them in `globals.css`.

## Structure

```
src/
  app/                    page, layout, global tokens
  config/                 business facts, styles & prices, photo slots
  components/
    sections/             the page sections, top to bottom
    motion/               Reveal (scroll-in) and ScrollShift (parallax / drift)
    ui/                   Button, ImageSlot, icons, Container
  features/booking/
    domain/               schema, options, message formatting, sms: link
    ui/                   provider, dialog, form, fields
```

All animations respect `prefers-reduced-motion`.
