export const topicPageSize = 96;

export function paginateTopicRows<T>(rows: readonly T[]): T[][] {
  const pages: T[][] = [];
  for (let offset = 0; offset < rows.length; offset += topicPageSize) {
    pages.push(rows.slice(offset, offset + topicPageSize));
  }
  return pages;
}
