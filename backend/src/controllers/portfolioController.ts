import { Request, Response } from 'express';
import { portfolioData } from '../data/portfolioData.js';

// Get all portfolio data
export const getPortfolioData = async (req: Request, res: Response): Promise<void> => {
  try {
    // Simulate async operation (in real app, this might fetch from database)
    await new Promise(resolve => setTimeout(resolve, 100));
    
    res.json({
      success: true,
      data: portfolioData
    });
  } catch (error) {
    console.error('Error fetching portfolio data:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to fetch portfolio data'
      }
    });
  }
};
