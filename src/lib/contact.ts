/**
 * Builds a `tel:` link from a human readable phone number.
 *
 * @param phoneNumber - Phone number as displayed, e.g. `080-4936-0656`.
 * @returns The `tel:` href containing only digits and an optional leading plus sign.
 */
export const toTelHref = (phoneNumber: string): string =>
  `tel:${phoneNumber.replace(/(?!^\+)\D/g, '')}`;

/**
 * Builds a `mailto:` link from an email address.
 *
 * @param address - Email address.
 * @returns The `mailto:` href.
 */
export const toMailHref = (address: string): string => `mailto:${address}`;
