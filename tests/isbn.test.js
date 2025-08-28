const ISBN = require('../src/utils/isbn');

describe('ISBN Utils', () => {
  describe('get10', () => {
    it('should convert ISBN-13 to ISBN-10', () => {
      expect(ISBN.get10('9780061120084')).toBe('0061120081');
    });

    it('should return ISBN-10 unchanged', () => {
      expect(ISBN.get10('0061120081')).toBe('0061120081');
    });
  });

  describe('get13', () => {
    it('should convert ISBN-10 to ISBN-13', () => {
      expect(ISBN.get13('0061120081')).toBe('9780061120084');
    });

    it('should return ISBN-13 unchanged', () => {
      expect(ISBN.get13('9780061120084')).toBe('9780061120084');
    });
  });

  describe('isValidISBN', () => {
    it('should validate correct ISBN-10', () => {
      expect(ISBN.isValidISBN('0061120081')).toBe(true);
      expect(ISBN.isValidISBN('123456789X')).toBe(true);
    });

    it('should validate correct ISBN-13', () => {
      expect(ISBN.isValidISBN('9780061120084')).toBe(true);
    });

    it('should reject invalid ISBNs', () => {
      expect(ISBN.isValidISBN('123')).toBe(false);
      expect(ISBN.isValidISBN('12345678901234')).toBe(false);
      expect(ISBN.isValidISBN('abcdefghij')).toBe(false);
    });

    it('should handle ISBNs with dashes', () => {
      expect(ISBN.isValidISBN('978-0-06-112008-4')).toBe(true);
      expect(ISBN.isValidISBN('0-06-112008-1')).toBe(true);
    });
  });
});
