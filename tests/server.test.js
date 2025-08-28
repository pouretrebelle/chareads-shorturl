const request = require('supertest');
const app = require('../src/server');

describe('Redirect Routes', () => {
  describe('GET /healthcheck', () => {
    it('should return health status', async () => {
      const response = await request(app)
        .get('/healthcheck')
        .expect(200);

      expect(response.body).toHaveProperty('version');
      expect(response.body).toHaveProperty('http', 'okay');
      expect(response.body).toHaveProperty('timestamp');
      expect(response.body).toHaveProperty('node_version');
    });
  });

  describe('Slug redirects (primary usage)', () => {
    it('should redirect slug to chareads by default', async () => {
      const response = await request(app)
        .get('/3gswbvkus')
        .expect(301);

      expect(response.headers.location).toBe('http://char.reviews/book/3gswbvkus');
    });

    it('should redirect slug to Amazon', async () => {
      const response = await request(app)
        .get('/3gswbvkus/amazon')
        .expect(301);

      expect(response.headers.location).toBe('http://www.amazon.com/dp/0061120081?tag=chareads-20');
    });

    it('should redirect slug to Goodreads', async () => {
      const response = await request(app)
        .get('/3gswbvkus/goodreads')
        .expect(301);

      expect(response.headers.location).toBe('https://www.goodreads.com/search?query=9780061120084');
    });

    it('should redirect slug to Book Depository', async () => {
      const response = await request(app)
        .get('/3gswbvkus/bookdepository')
        .expect(301);

      expect(response.headers.location).toBe('http://bookdepository.com/search?searchTerm=9780061120084&a_id=char');
    });
  });

  describe('ISBN redirects (fallback support)', () => {
    it('should redirect ISBN-13 to chareads by default', async () => {
      const response = await request(app)
        .get('/9780061120084')
        .expect(301);

      expect(response.headers.location).toBe('http://char.reviews/book/3gswbvkus');
    });

    it('should redirect ISBN-13 to Amazon', async () => {
      const response = await request(app)
        .get('/9780061120084/amazon')
        .expect(301);

      expect(response.headers.location).toBe('http://www.amazon.com/dp/0061120081?tag=chareads-20');
    });

    it('should redirect ISBN-10 to Amazon', async () => {
      const response = await request(app)
        .get('/0061120081/amazon')
        .expect(301);

      expect(response.headers.location).toBe('http://www.amazon.com/dp/0061120081?tag=chareads-20');
    });
  });

  describe('Website aliases', () => {
    it('should handle "gr" alias for Goodreads', async () => {
      const response = await request(app)
        .get('/3gswbvkus/gr')
        .expect(301);

      expect(response.headers.location).toBe('https://www.goodreads.com/search?query=9780061120084');
    });

    it('should handle "amzn" alias for Amazon', async () => {
      const response = await request(app)
        .get('/3gswbvkus/amzn')
        .expect(301);

      expect(response.headers.location).toBe('http://www.amazon.com/dp/0061120081?tag=chareads-20');
    });

    it('should handle "bd" alias for Book Depository', async () => {
      const response = await request(app)
        .get('/3gswbvkus/bd')
        .expect(301);

      expect(response.headers.location).toBe('http://bookdepository.com/search?searchTerm=9780061120084&a_id=char');
    });
  });

  describe('Base36 slug decoding', () => {
    it('should decode base36 slugs correctly', async () => {
      const response = await request(app)
        .get('/3gswbvkus/amazon')
        .expect(301);

      expect(response.headers.location).toBe('http://www.amazon.com/dp/0061120081?tag=chareads-20');
    });
  });

  describe('Root redirect', () => {
    it('should redirect root to personal website', async () => {
      const response = await request(app)
        .get('/')
        .expect(307);

      expect(response.headers.location).toBe('https://charlottedann.com');
    });
  });

  describe('Error handling', () => {
    it('should return 404 for unknown routes', async () => {
      await request(app)
        .get('/unknown-route')
        .expect(404);
    });

    it('should handle invalid base36 slugs gracefully', async () => {
      // This should trigger an error in the base conversion since it contains invalid base36 chars
      const response = await request(app)
        .get('/$invalid!/amazon')
        .expect(400);

      expect(response.text).toBe('Invalid ISBN format');
    });
  });

  describe('ISBN-10 support', () => {
    it('should handle ISBN-10 format', async () => {
      const response = await request(app)
        .get('/0061120081/amazon')
        .expect(301);

      expect(response.headers.location).toBe('http://www.amazon.com/dp/0061120081?tag=chareads-20');
    });
  });
});
