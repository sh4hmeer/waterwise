// handlers.ts
import { rest } from 'msw';
import { waterQualityData, wastewaterData } from './apiMockData';

// Define the handlers for the API endpoints
export const handlers = [
  // Handler for fetching water quality data
  rest.get('/api/data/all', (req, res, ctx) => {
    return res(ctx.json(waterQualityData));
  }),

  // Handler for fetching wastewater data
  rest.get('/api/wastewater/all', (req, res, ctx) => {
    return res(ctx.json(wastewaterData));
  }),
];
