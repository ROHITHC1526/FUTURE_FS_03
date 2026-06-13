const Blog = require('../models/Blog');

/**
 * GET /api/blog
 */
exports.getPosts = async (req, res, next) => {
  try {
    const { category, page = 1, limit = 10 } = req.query;
    const query = { isPublished: true };
    if (category) query.category = category;

    const posts = await Blog.find(query)
      .sort({ publishedAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .select('-content');

    const total = await Blog.countDocuments(query);

    res.json({
      success: true,
      count: posts.length,
      total,
      pages: Math.ceil(total / limit),
      data: posts,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/blog/:slug
 */
exports.getPost = async (req, res, next) => {
  try {
    const post = await Blog.findOne({ slug: req.params.slug, isPublished: true });
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    // Increment views
    post.views += 1;
    await post.save();

    res.json({ success: true, data: post });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/blog (admin)
 */
exports.createPost = async (req, res, next) => {
  try {
    req.body.author = req.user.id;
    req.body.authorName = req.user.name;
    if (req.body.isPublished) req.body.publishedAt = new Date();

    const post = await Blog.create(req.body);
    res.status(201).json({ success: true, data: post });
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/blog/:id (admin)
 */
exports.updatePost = async (req, res, next) => {
  try {
    if (req.body.isPublished && !req.body.publishedAt) {
      req.body.publishedAt = new Date();
    }

    const post = await Blog.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    res.json({ success: true, data: post });
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/blog/:id (admin)
 */
exports.deletePost = async (req, res, next) => {
  try {
    const post = await Blog.findByIdAndDelete(req.params.id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }
    res.json({ success: true, message: 'Post deleted' });
  } catch (err) {
    next(err);
  }
};
