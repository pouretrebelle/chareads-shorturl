const ISBN = require('./isbn');

/**
 * URL generation utilities for different book platforms
 */

/**
 * Generates the appropriate URL for a given website and identifier
 * @param {string} identifier - ISBN or slug
 * @param {string} website - Target website (goodreads, amazon, bookdepository, chareads)
 * @returns {string} - The generated URL
 */
function getLink(identifier, website) {
	switch(website) {
		case 'goodreads':
			return `https://www.goodreads.com/search?query=${identifier}`;
		case 'amazon':
      return `https://www.amazon.co.uk/dp/${ISBN.get10(identifier)}?tag=thcdex-21`;
	case 'bookdepository':
      return `https://www.amazon.co.uk/dp/${ISBN.get10(identifier)}?tag=thcdex-21`;
		case 'chareads':
		default:
			return `https://char.reviews/book/${identifier}`;
	}
}

/**
 * Normalizes website aliases to their full names
 * @param {string} website - Website name or alias
 * @returns {string} - Normalized website name
 */
function normalizeWebsite(website) {
	const aliases = {
		'gr': 'goodreads',
		'amzn': 'amazon',
		'bd': 'bookdepository'
	};
	return aliases[website] || website;
}

module.exports = {
	getLink,
	normalizeWebsite
};
