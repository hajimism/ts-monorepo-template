// ========== 型ユーティリティ ==========

/**
 * kebab-case → camelCase 型変換
 * @example
 * type T = KebabToCamelCase<'notify-subscribers'> // 'notifySubscribers'
 * type T = KebabToCamelCase<'sports-article-id'> // 'sportsArticleId'
 */
export type KebabToCamelCase<S extends string> =
  S extends `${infer F}-${infer R}`
    ? `${F}${Capitalize<KebabToCamelCase<R>>}`
    : S

// ========== ランタイム変換 ==========

/**
 * kebab-case → camelCase 変換
 * @example
 * kebabToCamelCase('notify-subscribers') // 'notifySubscribers'
 * kebabToCamelCase('sports-article-id') // 'sportsArticleId'
 */
export const kebabToCamelCase = <S extends string>(
  str: S,
): KebabToCamelCase<S> =>
  str.replace(/-([a-z])/g, (_, c) => c.toUpperCase()) as KebabToCamelCase<S>

/**
 * 先頭を大文字化
 */
export const capitalize = <S extends string>(str: S): Capitalize<S> =>
  (str.charAt(0).toUpperCase() + str.slice(1)) as Capitalize<S>
