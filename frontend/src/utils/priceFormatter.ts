/**
 * Format price in Indian Rupees (INR)
 * @param price - Price in number
 * @returns Formatted price string with ₹ symbol
 */
export const formatPrice = (price: number): string => {
  return `₹${price.toLocaleString('en-IN')}`;
};

/**
 * Format price with decimals (for cart totals, etc.)
 * @param price - Price in number
 * @returns Formatted price string with ₹ symbol and 2 decimals
 */
export const formatPriceWithDecimals = (price: number): string => {
  return `₹${price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

