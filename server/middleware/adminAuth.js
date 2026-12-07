import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import jwt from 'jsonwebtoken';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const adminAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token =
      req.headers.token ||
      (authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null);

    if (!token) {
      return res.status(401).json({ success: false, message: 'Not authorized. Admin login required.' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const expectedEmail = process.env.ADMIN_EMAIL || 'admin@forever.com';

    if (decoded?.role !== 'admin' || decoded?.email !== expectedEmail) {
      return res.status(403).json({ success: false, message: 'Forbidden. Invalid admin credentials.' });
    }

    req.adminEmail = decoded.email;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Admin session expired. Please login again.' });
  }
};

export default adminAuth;
