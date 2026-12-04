/** Fixed answer sets for the booking form. Values are stable ids; labels are what people read. */

export interface Option<V extends string = string> {
  value: V;
  label: string;
}

export const braidSizes = [
  { value: "small", label: "Small" },
  { value: "medium", label: "Medium" },
  { value: "large", label: "Large" },
  { value: "jumbo", label: "Jumbo" },
] as const satisfies readonly Option[];

export const braidLengths = [
  { value: "shoulder", label: "Shoulder length" },
  { value: "mid-back", label: "Mid-back" },
  { value: "waist", label: "Waist length" },
  { value: "hip", label: "Hip length or longer" },
] as const satisfies readonly Option[];

export const appointmentLocations = [
  { value: "studio", label: "At the studio" },
  { value: "home", label: "Home service" },
] as const satisfies readonly Option[];

export const extensionChoices = [
  { value: "bring-own", label: "I'll bring my own extensions" },
  { value: "provide", label: "Please provide extensions" },
] as const satisfies readonly Option[];

type Values<T extends readonly Option[]> = T[number]["value"];

export type BraidSize = Values<typeof braidSizes>;
export type BraidLength = Values<typeof braidLengths>;
export type AppointmentLocation = Values<typeof appointmentLocations>;
export type ExtensionChoice = Values<typeof extensionChoices>;

/** Tuple of an option list's values, for use with z.enum. */
export function valuesOf<T extends readonly Option[]>(options: T) {
  return options.map((o) => o.value) as unknown as [Values<T>, ...Values<T>[]];
}

export function labelOf(options: readonly Option[], value: string): string {
  return options.find((o) => o.value === value)?.label ?? value;
}
