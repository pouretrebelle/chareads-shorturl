# Chareads URL Shortener 📚

Ultra-short book affiliate links using base36-encoded slugs. Deployed as `cha.rs` for maximum brevity.

## 🚀 Primary Usage

**Most common pattern:**
```
https://cha.rs/{slug}/{platform}
```

### Examples

```bash
# Goodreads
https://cha.rs/3gswbvkus/gr
→ 301 https://www.goodreads.com/search?query=9780061120084

# Amazon affiliate
https://cha.rs/3gswbvkus/amzn  
→ 301 http://www.amazon.com/dp/0061120081?tag=chareads-20

# Book Depository affiliate
https://cha.rs/3gswbvkus/bd
→ 301 http://bookdepository.com/search?searchTerm=9780061120084&a_id=char

# Default (chareads)
https://cha.rs/3gswbvkus
→ 301 http://char.reviews/book/3gswbvkus
```

## 🔗 URL Structure

### Base36 Slugs (Primary)
```
/{slug}              → chareads.com
/{slug}/{platform}   → specified platform with affiliate
```

### Platform Aliases
| Alias | Platform | Usage |
|-------|----------|-------|
| `gr` | Goodreads | `cha.rs/{slug}/gr` |
| `amzn` | Amazon | `cha.rs/{slug}/amzn` |
| `bd` | Book Depository | `cha.rs/{slug}/bd` |

### Slug Generation
ISBNs → 9-character base36 slugs:
- `9780061120084` → `3gswbvkus`
- `9780593135204` → `3gt54mick`
- Creates 27-32 character URLs vs 50+ with full ISBNs

## 🛠️ Development

### Setup
```bash
npm install
npm start
# Server: http://localhost:4000
```

### Testing
```bash
npm test              # Run tests
npm run test:coverage # With coverage report
```

## 📁 Structure
```
src/
├── server.js              # Express app
├── routes/redirects.js    # Route handlers
└── utils/
    ├── isbn.js            # ISBN conversion
    ├── baseConversion.js  # Base36 encoding
    └── urlGenerator.js    # URL generation
```

## 🌐 Deployment

Ready for Heroku-24:
```bash
git push heroku main
```

Environment: `PORT` (default: 4000)

## 📖 API

### Supported Platforms
- `amazon` (`amzn`) - Amazon with affiliate tag
- `goodreads` (`gr`) - Goodreads search  
- `bookdepository` (`bd`) - Book Depository with affiliate
- `chareads` - Default platform

### Fallback Support
Also accepts full ISBNs:
```bash
https://cha.rs/9780061120084/gr    # Same as slug version
https://cha.rs/0061120081/amzn     # ISBN-10 support
```

## 🏥 Health Check
`GET /healthcheck` returns service status and version info.

## 🧪 Testing
- 42 tests, 90%+ coverage
- Base36 encoding/decoding
- ISBN validation/conversion  
- Platform redirects
- Error handling
