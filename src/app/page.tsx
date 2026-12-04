import { Approach } from "@/components/sections/Approach";
import { ClosingBanner } from "@/components/sections/ClosingBanner";
import { Craft } from "@/components/sections/Craft";
import { Hero } from "@/components/sections/Hero";
import { Philosophy } from "@/components/sections/Philosophy";
import { Prices } from "@/components/sections/Prices";
import { Signature } from "@/components/sections/Signature";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { Statement } from "@/components/sections/Statement";
import WhatsAppChat from "@/components/ui/Whatsapp";
import { BookingProvider } from "@/features/booking/ui/BookingProvider";

export default function Home() {
  return (
    <BookingProvider>
      <SiteHeader />
      <main>
        <Hero />
        <Philosophy />
        <Craft />
        <Signature />
        <Approach />
        <Statement />
        <Prices />
        <ClosingBanner />
      </main>
      <SiteFooter />
      <WhatsAppChat />
    </BookingProvider>
  );
}
