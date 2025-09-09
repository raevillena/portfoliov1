import type { PortfolioData, ApiResponse } from '../types/portfolio';

// API configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// Generic API request function
async function apiRequest<T>(endpoint: string): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: ApiResponse<T> = await response.json();
    
    if (!data.success) {
      throw new Error(data.error?.message || 'API request failed');
    }
    
    return data.data as T;
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
}

// Portfolio API functions
export const portfolioApi = {
  // Get all portfolio data
  async getPortfolioData(): Promise<PortfolioData> {
    return apiRequest<PortfolioData>('/portfolio');
  },
  
  // Get projects only
  async getProjects(): Promise<{ message: string }> {
    return apiRequest<{ message: string }>('/portfolio/projects');
  },
  
  // Get skills only
  async getSkills(): Promise<{ message: string }> {
    return apiRequest<{ message: string }>('/portfolio/skills');
  },
  
  // Get experience only
  async getExperience(): Promise<{ message: string }> {
    return apiRequest<{ message: string }>('/portfolio/experience');
  }
};
