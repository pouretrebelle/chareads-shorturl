/**
 * Base conversion utilities for creating short slugs from ISBNs
 */

/**
 * Converts a number to base 36 representation
 * @param {string|number} num - The number to convert
 * @param {number} minDigits - Minimum digits to pad with zeros
 * @returns {string} - Base 36 representation
 */
function toBase36(num, minDigits = 9) {
  const result = parseInt(num, 10).toString(36);
  return result.padStart(minDigits, '0');
}

/**
 * Converts a base 36 string back to base 10
 * @param {string} str - The base 36 string to convert
 * @returns {string} - Base 10 representation
 * @throws {Error} - If the input contains invalid base36 characters
 */
function fromBase36(str) {
  // Validate that the string contains only valid base36 characters
  if (!/^[0-9a-z]+$/i.test(str)) {
    throw new Error('Invalid base36 characters');
  }
  
  const result = parseInt(str, 36);
  if (isNaN(result)) {
    throw new Error('Failed to convert base36 string');
  }
  
  return result.toString(10);
}

module.exports = {
  toBase36,
  fromBase36
};
