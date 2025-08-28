const { toBase36, fromBase36 } = require('../src/utils/baseConversion');

describe('Base Conversion Utils', () => {
  describe('toBase36', () => {
    it('should convert numbers to base36', () => {
      expect(toBase36('9780061120084')).toBe('3gswbvkus');
    });

    it('should pad with zeros to minimum digits', () => {
      expect(toBase36('123', 5)).toBe('0003f');
    });

    it('should handle string numbers', () => {
      expect(toBase36('100')).toBe('00000002s');
    });

    it('should handle numeric input', () => {
      expect(toBase36(100)).toBe('00000002s');
    });
  });

  describe('fromBase36', () => {
    it('should convert base36 back to decimal', () => {
      expect(fromBase36('3gswbvkus')).toBe('9780061120084');
    });

    it('should handle padded base36', () => {
      expect(fromBase36('0003f')).toBe('123');
    });

    it('should handle single character', () => {
      expect(fromBase36('z')).toBe('35');
    });
  });

  describe('round trip conversion', () => {
    it('should maintain data integrity', () => {
      const original = '9780593135204';
      const base36 = toBase36(original);
      const converted = fromBase36(base36);
      expect(converted).toBe(original);
    });

    it('should work with various ISBN numbers', () => {
      const isbns = ['9780061120084', '9780593135204', '9781234567890'];
      
      isbns.forEach(isbn => {
        const base36 = toBase36(isbn);
        const converted = fromBase36(base36);
        expect(converted).toBe(isbn);
      });
    });
  });
});
