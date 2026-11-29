import { Article } from '../models/Article.js';

export async function getArticles(req, res) {
  try {
    let articles = [];
    try {
      articles = await Article.find().sort({ createdAt: -1 });
    } catch (e) {
      articles = [];
    }
    res.json({ success: true, count: articles.length, data: articles });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function getArticleBySlug(req, res) {
  try {
    const article = await Article.findOne({ slug: req.params.slug });
    if (!article) return res.status(404).json({ success: false, message: 'Article not found' });
    res.json({ success: true, data: article });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function createArticle(req, res) {
  try {
    const { title, slug, category, readTime, excerpt, excerptTe, content, image, author, status } = req.body;
    const article = await Article.create({
      title,
      slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
      category: category || 'Design Thinking',
      readTime: readTime || '5 min read',
      excerpt,
      excerptTe,
      content,
      image,
      author: author || 'Sri Sana Editorial Team',
      status: status || 'published',
    });
    res.status(201).json({ success: true, data: article, message: 'Article published successfully.' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export async function updateArticle(req, res) {
  try {
    const article = await Article.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!article) return res.status(404).json({ success: false, message: 'Article not found' });
    res.json({ success: true, data: article, message: 'Article updated successfully.' });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export async function deleteArticle(req, res) {
  try {
    const article = await Article.findByIdAndDelete(req.params.id);
    if (!article) return res.status(404).json({ success: false, message: 'Article not found' });
    res.json({ success: true, message: 'Article deleted successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
