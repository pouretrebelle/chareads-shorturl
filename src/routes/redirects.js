const { toBase36, fromBase36 } = require('../utils/baseConversion');
const { getLink, normalizeWebsite } = require('../utils/urlGenerator');
const ISBN = require('../utils/isbn');

/**
 * Creates a base36 slug from an ISBN
 * @param {string} isbn - The ISBN to convert
 * @returns {string} - The base36 slug
 */
function createSlug(isbn) {
	try {
		const isbn13 = ISBN.get13(isbn);
		return toBase36(isbn13, 9);
	} catch (error) {
		console.log('Error creating slug:', error);
		return isbn;
	}
}

/**
 * Handles book redirect requests
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
function handleBookRedirect(req, res) {
	const urlParts = req.url.split('/').filter(part => part !== '');
	let isbn = urlParts[0];
	let website = urlParts.length > 1 ? urlParts[1] : 'chareads';

	// Decode Base36 slugs if necessary
	if (isbn.length !== 10 && isbn.length !== 13) {
		try {
			let decoded = fromBase36(isbn);
			// Validate the decoded result is numeric
			if (!/^\d+$/.test(decoded)) {
				throw new Error('Invalid numeric result');
			}
			// Add leading zeros if necessary
			if (decoded.length === 9) decoded = '0' + decoded;
			if (decoded.length === 12) decoded = '0' + decoded;
			isbn = decoded;
		} catch (error) {
			console.log('Error decoding slug:', error);
			return res.status(400).send('Invalid ISBN format');
		}
	}

	// Normalize website aliases
	website = normalizeWebsite(website);

	// Generate the appropriate URL
	let targetUrl;
	if (website === 'chareads') {
		// For chareads, use the slug format
		const slug = createSlug(isbn);
		targetUrl = getLink(slug, website);
	} else {
		// For other sites, use the ISBN directly
		targetUrl = getLink(isbn, website);
	}
	
	console.log(`Redirecting ${isbn} to ${website}: ${targetUrl}`);
	res.redirect(301, targetUrl);
}

/**
 * Handles root redirect to personal website
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
function handleRootRedirect(req, res) {
	res.redirect(307, 'https://charlottedann.com');
}

module.exports = {
	handleBookRedirect,
	handleRootRedirect
};
