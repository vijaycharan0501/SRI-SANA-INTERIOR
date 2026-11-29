import fs from 'fs';
import path from 'path';

export async function uploadImage(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No image file uploaded.' });
    }

    const host = req.get('host');
    const protocol = req.protocol;
    const fileUrl = `${protocol}://${host}/uploads/${req.file.filename}`;

    res.json({
      success: true,
      data: {
        filename: req.file.filename,
        originalName: req.file.originalname,
        size: req.file.size,
        mimetype: req.file.mimetype,
        url: fileUrl,
      },
      message: 'Image uploaded successfully.',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function listUploadedImages(req, res) {
  try {
    const uploadDir = path.resolve(process.cwd(), 'uploads');
    if (!fs.existsSync(uploadDir)) {
      return res.json({ success: true, count: 0, data: [] });
    }

    const host = req.get('host');
    const protocol = req.protocol;

    const files = fs
      .readdirSync(uploadDir)
      .filter((file) => !file.startsWith('.') && /\.(jpg|jpeg|png|webp|avif)$/i.test(file))
      .map((filename) => {
        const stats = fs.statSync(path.join(uploadDir, filename));
        return {
          filename,
          url: `${protocol}://${host}/uploads/${filename}`,
          size: stats.size,
          createdAt: stats.birthtime,
        };
      })
      .sort((a, b) => b.createdAt - a.createdAt);

    res.json({ success: true, count: files.length, data: files });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
