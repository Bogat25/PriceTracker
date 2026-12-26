const STORES = ['tesco', 'auchan'];

/**
 * Brand-independent accent colour per store, used for chips, badges and names.
 * A CSS variable (styles.css), so it follows the theme without a new render.
 */
export function storeAccent(storeId: string): string {
  return STORES.includes(storeId) ? `var(--store-${storeId})` : '#64748b';
}
