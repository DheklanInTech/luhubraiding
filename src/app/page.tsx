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
import { TextUsChat } from "@/components/ui/TextUsChat";
import { BookingProvider } from "@/features/booking/ui/BookingProvider";

export default function Home() {
  return (
    <BookingProvider>
      <SiteHeader />
      <main>
        <Hero />
        <Philosophy />
        <Prices />
        <Craft />
        <Signature />
        <Approach />
        <Statement />
        <ClosingBanner />
      </main>
      <SiteFooter />
      <TextUsChat />
    </BookingProvider>
  );
}
