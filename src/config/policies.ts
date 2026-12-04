/**
 * Booking & appointment policies, shown in the Prices section and the booking form.
 * Each policy is a short paragraph, a list of points, or both.
 */
export interface Policy {
  title: string;
  text?: string;
  points?: readonly string[];
}

export const DEPOSIT_AMOUNT = "$30";

export const policies = [
  {
    title: "Deposit",
    text: `A ${DEPOSIT_AMOUNT} non-refundable deposit is required to secure your appointment. This deposit will be applied toward the total cost of your hair braiding service. Your appointment is not confirmed until the deposit is received.`,
  },
  {
    title: "Cancellation",
    text: "Please provide at least 24 hours' notice if you need to cancel your appointment. All deposits are non-refundable. No-shows will automatically forfeit their deposit, and a new deposit will be required for future bookings.",
  },
  {
    title: "Late arrivals",
    points: [
      "A 15-minute grace period is allowed.",
      "Arriving more than 15 minutes late will result in a $10 late fee.",
      "Arriving 30 minutes late or more may result in cancellation of your appointment and forfeiture of your deposit.",
      "Please communicate as soon as possible if you are running late.",
    ],
  },
  {
    title: "Rescheduling",
    text: "Appointments may be rescheduled at least 24 hours in advance without losing your deposit. Your deposit may be transferred to a new appointment only once. Rescheduling with less than 24 hours' notice will require a new deposit.",
  },
] as const satisfies readonly Policy[];
