/**
 * ISBN utility functions for validation and conversion between ISBN-10 and ISBN-13 formats
 */

function get10(isbn) {
	return changeTo(isbn, 10);
}

function get13(isbn) {
	return changeTo(isbn, 13);
}

function changeTo(isbn, len) {
	let prefix, main;
	if (isbn.length == len) return isbn;
	main = isbn.length == 13 ? isbn.slice(3,12) : isbn.slice(0,9);
	prefix = isbn.length == 13 ? isbn.slice(0,2) : '978';
	if (len == 13) {
		return prefix+main+checkDigit(prefix+main);
	} else {
		return main+checkDigit(main);
	}
}

// check digit method from https://github.com/coolaj86/isbnjs
function checkDigit(isbn) {
	let c, n;
	if (isbn.match(/^\d{9}[\dX]?$/)) {
		c = 0;
		for (n = 0; n < 9; n += 1) {
			c += (10 - n) * isbn.charAt(n);
		}
		c = (11 - c % 11) % 11;
		return c === 10 ? 'X' : String(c);

	} else if (isbn.match(/(?:978|979)\d{9}[\dX]?/)) {
		c = 0;
		for (n = 0; n < 12; n += 2) {
			c += Number(isbn.charAt(n)) + 3 * isbn.charAt(n + 1);
		}
		return String((10 - c % 10) % 10);
	}
	return null;
}

/**
 * Validates if a string is a valid ISBN-10 or ISBN-13
 * @param {string} isbn - The ISBN to validate
 * @returns {boolean} - True if valid ISBN
 */
function isValidISBN(isbn) {
	const cleaned = isbn.replace(/[^\dX]/g, '');
	return /^\d{10}$/.test(cleaned) || /^\d{9}X$/.test(cleaned) || /^\d{13}$/.test(cleaned);
}

module.exports = {
	get10,
	get13,
	isValidISBN
};
