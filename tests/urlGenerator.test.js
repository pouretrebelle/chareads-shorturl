const { getLink, normalizeWebsite } = require('../src/utils/urlGenerator');

describe('URL Generator Utils', () => {
  describe('getLink', () => {
    it('should generate Goodreads search URLs', () => {
      const url = getLink('9780061120084', 'goodreads');
      expect(url).toBe('https://www.goodreads.com/search?query=9780061120084');
    });

    it('should generate Amazon URLs with affiliate tag', () => {
      const url = getLink('9780061120084', 'amazon');
      expect(url).toBe('http://www.amazon.com/dp/0061120081?tag=chareads-20');
    });

    it('should generate Book Depository URLs with affiliate', () => {
      const url = getLink('9780061120084', 'bookdepository');
      expect(url).toBe('http://bookdepository.com/search?searchTerm=9780061120084&a_id=char');
    });

    it('should generate Chareads URLs', () => {
      const url = getLink('3gswbvkus', 'chareads');
      expect(url).toBe('http://char.reviews/book/3gswbvkus');
    });

    it('should default to chareads for unknown websites', () => {
      const url = getLink('3gswbvkus', 'unknown');
      expect(url).toBe('http://char.reviews/book/3gswbvkus');
    });

    it('should default to chareads when no website specified', () => {
      const url = getLink('3gswbvkus');
      expect(url).toBe('http://char.reviews/book/3gswbvkus');
    });
  });

  describe('normalizeWebsite', () => {
    it('should normalize website aliases', () => {
      expect(normalizeWebsite('gr')).toBe('goodreads');
      expect(normalizeWebsite('amzn')).toBe('amazon');
      expect(normalizeWebsite('bd')).toBe('bookdepository');
    });

    it('should return unchanged for known websites', () => {
      expect(normalizeWebsite('goodreads')).toBe('goodreads');
      expect(normalizeWebsite('amazon')).toBe('amazon');
      expect(normalizeWebsite('bookdepository')).toBe('bookdepository');
      expect(normalizeWebsite('chareads')).toBe('chareads');
    });

    it('should return unchanged for unknown websites', () => {
      expect(normalizeWebsite('unknown')).toBe('unknown');
    });
  });
});
