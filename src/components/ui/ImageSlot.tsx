import Image from "next/image";
import { cn } from "@/lib/cn";
import { CameraIcon } from "./icons";

/** A photo, or the description of the photo that will go here. */
export interface MediaSlot {
  src: string;
  alt: string;
  /** Shown on the placeholder so the owner knows which photo goes where. */
  hint: string;
}

type Tone = "sand" | "stone" | "sage" | "moss";

const tones: Record<Tone, string> = {
  sand: "bg-sand-200 text-moss-900",
  stone: "bg-stone-200 text-moss-900",
  sage: "bg-sage-500 text-linen-50",
  moss: "bg-moss-900 text-linen-50",
};

interface ImageSlotProps {
  media: MediaSlot;
  tone?: Tone;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Hide the placeholder label, e.g. when type sits on top of the slot. */
  quiet?: boolean;
}

/**
 * A photo, or — until the brand's pictures are added — a flat placeholder
 * that says which photo belongs here. The parent sets the size.
 */
export function ImageSlot({ media, tone = "sand", className, sizes = "50vw", priority, quiet }: ImageSlotProps) {
  return (
    <div className={cn("relative overflow-hidden", tones[tone], className)}>
      {media.src ? (
        <Image src={media.src} alt={media.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div role="img" aria-label={media.alt} className="absolute inset-0">
          {!quiet && (
            <span className="absolute bottom-3 left-3 flex max-w-[85%] items-center gap-2 text-xs font-medium tracking-wide">
              <CameraIcon className="size-4 shrink-0" />
              {media.hint}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
