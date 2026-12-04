import "server-only";
import type { WhatsAppCloudConfig } from "./whatsappCloudNotifier";

export interface BookingDeliveryConfig {
  /** Owner's WhatsApp number in international format, e.g. +2348012345678. */
  ownerPhone: string;
  /** Present only when every Cloud API variable is set. */
  cloud?: WhatsAppCloudConfig;
}

type Env = Record<string, string | undefined>;

/** Reads delivery settings from environment variables. Returns null if the owner's number is missing. */
export function readBookingDeliveryConfig(env: Env = process.env): BookingDeliveryConfig | null {
  const ownerPhone = env.WHATSAPP_OWNER_NUMBER?.trim();
  if (!ownerPhone) return null;

  const accessToken = env.WHATSAPP_CLOUD_ACCESS_TOKEN?.trim();
  const phoneNumberId = env.WHATSAPP_CLOUD_PHONE_NUMBER_ID?.trim();
  if (!accessToken || !phoneNumberId) return { ownerPhone };

  const templateName = env.WHATSAPP_TEMPLATE_NAME?.trim();
  // Without a template, the Cloud API accepts free-form text but silently drops it
  // unless the owner messaged the business number in the last 24 hours. So the
  // fallback stays in charge unless a template is set, or free-form is opted into.
  const allowFreeform = env.WHATSAPP_ALLOW_FREEFORM === "true";
  if (!templateName && !allowFreeform) {
    console.warn(
      "WhatsApp Cloud API credentials are set but WHATSAPP_TEMPLATE_NAME is not — using click-to-chat instead.",
    );
    return { ownerPhone };
  }
  return {
    ownerPhone,
    cloud: {
      accessToken,
      phoneNumberId,
      ownerPhone,
      apiVersion: env.WHATSAPP_CLOUD_API_VERSION?.trim() || undefined,
      template: templateName
        ? { name: templateName, language: env.WHATSAPP_TEMPLATE_LANGUAGE?.trim() || "en" }
        : undefined,
    },
  };
}
