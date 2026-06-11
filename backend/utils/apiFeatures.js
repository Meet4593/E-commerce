// ─── APIFeatures Class ─────────────────────────────────────────────────────
class APIFeatures {
  constructor(query, queryString) {
    this.query = query;
    this.queryString = queryString;
  }

  // ─── Filter ──────────────────────────────────────────────────────────────
  filter() {
    const queryObj = { ...this.queryString };

    // Exclude non-filter fields
    const excludedFields = ['page', 'sort', 'limit', 'fields', 'search', 'keyword'];
    excludedFields.forEach((field) => delete queryObj[field]);

    // Convert to MongoDB operators (gte, gt, lte, lt)
    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, (match) => `$${match}`);

    const parsedQuery = JSON.parse(queryStr);

    // Handle array filters (e.g., ?tags=electronics,sale)
    Object.keys(parsedQuery).forEach((key) => {
      if (typeof parsedQuery[key] === 'string' && parsedQuery[key].includes(',')) {
        parsedQuery[key] = { $in: parsedQuery[key].split(',') };
      }
    });

    // Handle price range
    if (parsedQuery.minPrice || parsedQuery.maxPrice) {
      parsedQuery.price = {};
      if (parsedQuery.minPrice) {
        parsedQuery.price.$gte = parseFloat(parsedQuery.minPrice);
        delete parsedQuery.minPrice;
      }
      if (parsedQuery.maxPrice) {
        parsedQuery.price.$lte = parseFloat(parsedQuery.maxPrice);
        delete parsedQuery.maxPrice;
      }
    }

    // Handle rating filter
    if (parsedQuery.rating) {
      parsedQuery.ratings = { $gte: parseFloat(parsedQuery.rating) };
      delete parsedQuery.rating;
    }

    this.query = this.query.find(parsedQuery);
    return this;
  }

  // ─── Search ───────────────────────────────────────────────────────────────
  search() {
    const keyword = this.queryString.search || this.queryString.keyword;
    if (keyword) {
      this.query = this.query.find({
        $text: { $search: keyword },
      });
    }
    return this;
  }

  // ─── Sort ─────────────────────────────────────────────────────────────────
  sort() {
    if (this.queryString.sort) {
      const sortBy = this.queryString.sort.split(',').join(' ');
      this.query = this.query.sort(sortBy);
    } else {
      this.query = this.query.sort('-createdAt');
    }
    return this;
  }

  // ─── Limit Fields ─────────────────────────────────────────────────────────
  limitFields() {
    if (this.queryString.fields) {
      const fields = this.queryString.fields.split(',').join(' ');
      this.query = this.query.select(fields);
    } else {
      this.query = this.query.select('-__v');
    }
    return this;
  }

  // ─── Paginate ─────────────────────────────────────────────────────────────
  paginate(defaultLimit = 12) {
    const page = parseInt(this.queryString.page, 10) || 1;
    const limit = Math.min(parseInt(this.queryString.limit, 10) || defaultLimit, 100);
    const skip = (page - 1) * limit;

    this.query = this.query.skip(skip).limit(limit);
    this.page = page;
    this.limit = limit;
    return this;
  }
}

module.exports = APIFeatures;
