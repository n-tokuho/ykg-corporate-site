/** A category that groups works in the WORKS section. */
export type WorkCategory<TId extends string = string> = {
  id: TId;
  label: string;
  labelEn: string;
};

/** Minimum shape a work needs so that it can be grouped. */
export type CategorizedWork<TId extends string = string> = {
  category: TId;
  featured?: boolean;
};

/** A work paired with the number shown on its card. */
export type NumberedWork<TWork> = {
  number: string;
  work: TWork;
};

/** Works of a single category, split into the large (featured) row and the regular row. */
export type WorkGroup<TWork, TId extends string = string> = {
  category: WorkCategory<TId>;
  featured: NumberedWork<TWork>[];
  regular: NumberedWork<TWork>[];
};

const WORK_NUMBER_DIGITS = 2;

/**
 * Formats a 1-based position as the zero padded label shown on a work card.
 *
 * @param position - 1-based position of the work in its row.
 * @returns The zero padded label, e.g. `01`.
 */
export const formatWorkNumber = (position: number): string =>
  String(position).padStart(WORK_NUMBER_DIGITS, '0');

const numberWorks = <TWork>(works: readonly TWork[]): NumberedWork<TWork>[] =>
  works.map((work, index) => ({ number: formatWorkNumber(index + 1), work }));

/**
 * Groups works by category in the order of the category list.
 * Categories without any work are omitted so that empty headings are never rendered.
 *
 * @param works - All works in display order.
 * @param categories - Categories in display order.
 * @returns One group per non-empty category.
 */
export const groupWorksByCategory = <TId extends string, TWork extends CategorizedWork<TId>>(
  works: readonly TWork[],
  categories: readonly WorkCategory<TId>[],
): WorkGroup<TWork, TId>[] =>
  categories.flatMap((category) => {
    const categoryWorks = works.filter((work) => work.category === category.id);
    if (categoryWorks.length === 0) {
      return [];
    }
    // デザイン上、番号は行(大カード行・通常カード行)ごとに01から振り直す
    return [
      {
        category,
        featured: numberWorks(categoryWorks.filter((work) => work.featured === true)),
        regular: numberWorks(categoryWorks.filter((work) => work.featured !== true)),
      },
    ];
  });
