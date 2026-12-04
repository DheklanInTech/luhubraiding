# Luhubraiding — landing page

A one-page site for Luhubraiding, built with Next.js 15 (App Router), TypeScript and Tailwind CSS v4. The look comes from the Sage design system: linen, moss, sage, sand and stone; Raleway for text; a high-contrast serif for the wordmark; square corners; a frosted floating nav.

## Run it

```bash
npm install
cp .env.example .env.local   # then set WHATSAPP_OWNER_NUMBER
npm run dev                  # http://localhost:3000
```

## How bookings reach WhatsApp

Every "Book appointment" button opens the booking modal. When the visitor submits it, `POST /api/booking` validates the answers on the server (the browser runs the same checks first).

There are two delivery modes, picked automatically from `.env.local`:

| Mode | When | What happens |
| --- | --- | --- |
| **Click-to-chat** (default) | Only `WHATSAPP_OWNER_NUMBER` is set | The visitor sees **Send on WhatsApp**. It opens WhatsApp with the booking already typed to the owner's number, and they press send. The owner sees the customer's own number, so they can reply directly. |
| **Fully automatic** | Cloud API token + phone number ID + an approved template | The booking goes straight to the owner's WhatsApp from the business number. The visitor just sees "Booking sent". If the API call fails, the visitor gets the click-to-chat button instead, so the booking isn't lost. |

### Setting up automatic delivery (WhatsApp Business Cloud API)

1. In Meta for Developers, create an app and add WhatsApp. Then note the **Phone number ID** and create a **permanent access token** (through a system user).
2. Create a **message template**, category *Utility*, with one body variable. For example: `New booking request: {{1}}`. Wait for it to be approved.
3. Set `WHATSAPP_CLOUD_ACCESS_TOKEN`, `WHATSAPP_CLOUD_PHONE_NUMBER_ID`, `WHATSAPP_TEMPLATE_NAME` and `WHATSAPP_TEMPLATE_LANGUAGE`.

The template is required on purpose. Without one, WhatsApp accepts free-form messages but quietly drops them unless the owner has messaged the business number in the last 24 hours. A booking could then show as "sent" and never arrive.

## Things to fill in before launch

- **Photos:** the brand photos are in `public/images/`, named `luhubraiding-<style>.jpg`. Each file carries Luhubraiding metadata: title, description, creator, copyright and keywords, in both EXIF and XMP. Camera and location data were removed. To swap a photo, add the new file there and change its `src` in `src/config/media.ts` (for page sections) or `src/config/services.ts` (for style cards).
- **Prices:** set `priceFrom` for each style in `src/config/services.ts`. That list also drives the booking form.
- **Contact details, hours and socials:** set these in `src/config/site.ts`. Each social link stays hidden until its URL is set.
- **Time slots, sizes and lengths:** edit these in `src/features/booking/domain/options.ts`.
- **Display font:** Bilagike, the brand serif, isn't bundled. The wordmark uses Bodoni Moda until it is. Add the font files with `next/font/local` and point `--font-display` at them in `globals.css`.

## Structure

```
src/
  app/                    page, layout, global tokens, /api/booking route
  config/                 business facts, styles & prices, photo slots
  components/
    sections/             the page sections, top to bottom
    motion/               Reveal (scroll-in) and ScrollShift (parallax / drift)
    ui/                   Button, ImageSlot, icons, Container
  features/booking/
    domain/               schema, options, message formatting (shared client + server)
    server/               submitBooking use case, Cloud API notifier, env config
    client/               sendBooking (fetch wrapper)
    ui/                   provider, dialog, form, fields
```

All animations respect `prefers-reduced-motion`.
