const INDEXING_ALLOWED_VALUE = 'true';

/**
 * Decides whether search engines may index the site.
 * Indexing stays blocked unless the flag is explicitly set, so that a build with a
 * missing or mistyped setting never gets indexed by accident.
 *
 * @param flag - Raw value of the `PUBLIC_ALLOW_INDEXING` environment variable.
 * @returns `true` only when the flag is exactly `true`.
 */
export const isIndexingAllowed = (flag: string | undefined): boolean =>
  flag === INDEXING_ALLOWED_VALUE;
