import "server-only";
import type { Booking } from "../domain/booking";
import { bookingMessage, bookingSummaryLine } from "../domain/bookingMessage";
import { toWhatsAppNumber } from "../domain/whatsappLink";
import { NotifierError, type BookingNotifier } from "./notifier";

export interface WhatsAppCloudConfig {
  accessToken: string;
  /** The Cloud API "Phone number ID" of the business number that sends. */
  phoneNumberId: string;
  /** The owner's personal WhatsApp number that receives bookings. */
  ownerPhone: string;
  /**
   * An approved message template with one body variable ({{1}}).
   * WhatsApp only delivers free-form text if the owner messaged the business
   * number in the last 24 hours, so production setups should use a template.
   */
  template?: { name: string; language: string };
  apiVersion?: string;
}

type Fetch = typeof fetch;

/** Sends bookings through the WhatsApp Business Cloud API (Meta Graph API). */
export class WhatsAppCloudNotifier implements BookingNotifier {
  constructor(
    private readonly config: WhatsAppCloudConfig,
    private readonly fetchImpl: Fetch = fetch,
  ) {}

  async notify(booking: Booking): Promise<void> {
    const version = this.config.apiVersion ?? "v21.0";
    const url = `https://graph.facebook.com/${version}/${this.config.phoneNumberId}/messages`;

    const response = await this.fetchImpl(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.config.accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(this.buildPayload(booking)),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      const detail = await response.json().catch(() => undefined);
      throw new NotifierError(`WhatsApp Cloud API responded ${response.status}`, detail);
    }
  }

  private buildPayload(booking: Booking) {
    const base = {
      messaging_product: "whatsapp",
      to: toWhatsAppNumber(this.config.ownerPhone),
    };
    const { template } = this.config;

    if (template) {
      return {
        ...base,
        type: "template",
        template: {
          name: template.name,
          language: { code: template.language },
          components: [
            { type: "body", parameters: [{ type: "text", text: bookingSummaryLine(booking) }] },
          ],
        },
      };
    }

    return { ...base, type: "text", text: { preview_url: false, body: bookingMessage(booking) } };
  }
}
