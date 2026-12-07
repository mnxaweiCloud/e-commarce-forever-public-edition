import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import jwt from 'jsonwebtoken';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const authUser = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token =
      req.headers.token ||
      (authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null);

    if (!token) {
      return res.status(401).json({ success: false, message: 'Not authorized. Please sign in.' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded?.id) {
      return res.status(401).json({ success: false, message: 'Invalid authentication token.' });
    }

    req.userId = decoded.id;
    if (req.body && typeof req.body === 'object') {
      req.body.userId = decoded.id;
    }

    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Session expired. Please sign in again.' });
  }
};

export default authUser;
