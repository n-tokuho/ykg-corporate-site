/** A work paired with the number shown on its card. */
export type NumberedWork<TWork> = {
  number: string;
  work: TWork;
};

const WORK_NUMBER_DIGITS = 2;

/**
 * Formats a 1-based position as the zero padded label shown on a work card.
 *
 * @param position - 1-based position of the work in the gallery.
 * @returns The zero padded label, e.g. `01`.
 */
export const formatWorkNumber = (position: number): string =>
  String(position).padStart(WORK_NUMBER_DIGITS, '0');

/**
 * Pairs each work with its sequential card number, keeping the source order.
 *
 * @param works - All works in display order.
 * @returns The works with their zero padded numbers.
 */
export const numberWorks = <TWork>(works: readonly TWork[]): NumberedWork<TWork>[] =>
  works.map((work, index) => ({ number: formatWorkNumber(index + 1), work }));
