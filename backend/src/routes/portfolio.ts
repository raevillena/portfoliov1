import { Router } from 'express';
import { getPortfolioData } from '../controllers/portfolioController.js';

const router = Router();

// GET /api/portfolio - Get all portfolio data
router.get('/', getPortfolioData);

// GET /api/portfolio/projects - Get projects only
router.get('/projects', (req, res) => {
  // This would typically call a specific controller method
  res.json({ message: 'Projects endpoint - to be implemented' });
});

// GET /api/portfolio/skills - Get skills only
router.get('/skills', (req, res) => {
  res.json({ message: 'Skills endpoint - to be implemented' });
});

// GET /api/portfolio/experience - Get experience only
router.get('/experience', (req, res) => {
  res.json({ message: 'Experience endpoint - to be implemented' });
});

export { router as portfolioRoutes };
