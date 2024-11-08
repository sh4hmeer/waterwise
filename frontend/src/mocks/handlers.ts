import { rest } from 'msw';
import { waterQualityData, wastewaterData } from './apiMockData';
import { WaterQualityPromise, WasteWaterPromise } from '../types/Promises';

export const handlers = [
  rest.get('/api/data/all', (req, res, ctx) => {
    return res(ctx.json(waterQualityData));
  }),

  rest.get('/api/wastewater/all', (req, res, ctx) => {
    return res(ctx.json(wastewaterData));
  }),

  rest.post('/api/data', (req, res, ctx) => {
    return req.json<WaterQualityPromise>().then((newData) => {
      if (!newData) {
        return res(ctx.status(400), ctx.json({ message: 'Invalid data' }));
      }
      waterQualityData.push(newData);
      return res(ctx.status(201), ctx.json(newData));
    });
  }),

  rest.put('/api/data/:id', (req, res, ctx) => {
    const { id } = req.params;
    const numberId = Number(id);
    return req.json<WaterQualityPromise>().then((updatedData) => {
      if (!updatedData) {
        return res(ctx.status(400), ctx.json({ message: 'Invalid data' }));
      }
      const index = waterQualityData.findIndex((item) => item.id === numberId);
      if (index === -1) {
        return res(ctx.status(404), ctx.json({ message: 'Not Found' }));
      }
      waterQualityData[index] = { ...waterQualityData[index], ...updatedData };
      return res(ctx.status(200), ctx.json(waterQualityData[index]));
    });
  }),

  rest.delete('/api/data/:id', (req, res, ctx) => {
    const { id } = req.params;
    const numberId = Number(id);
    const index = waterQualityData.findIndex((item) => item.id === numberId);
    if (index === -1) {
      return res(ctx.status(404), ctx.json({ message: 'Not Found' })); // Not found
    }
    waterQualityData.splice(index, 1); // Delete the item
    return res(ctx.status(204));
  }),

  rest.post('/api/wastewater', (req, res, ctx) => {
    return req.json<WasteWaterPromise>().then((newData) => {
      if (!newData) {
        return res(ctx.status(400), ctx.json({ message: 'Invalid data' }));
      }
      wastewaterData.push(newData);
      return res(ctx.status(201), ctx.json(newData));
    });
  }),

  rest.put('/api/wastewater/:id', (req, res, ctx) => {
    const { id } = req.params;
    const numberId = Number(id);
    return req.json<WasteWaterPromise>().then((updatedData) => {
      if (!updatedData) {
        return res(ctx.status(400), ctx.json({ message: 'Invalid data' }));
      }
      const index = wastewaterData.findIndex((item) => item.id === numberId);
      if (index === -1) {
        return res(ctx.status(404), ctx.json({ message: 'Not Found' })); // Not found
      }
      wastewaterData[index] = { ...wastewaterData[index], ...updatedData };
      return res(ctx.status(200), ctx.json(wastewaterData[index]));
    });
  }),

  rest.delete('/api/wastewater/:id', (req, res, ctx) => {
    const { id } = req.params;
    const numberId = Number(id);
    const index = wastewaterData.findIndex((item) => item.id === numberId);
    if (index === -1) {
      return res(ctx.status(404), ctx.json({ message: 'Not Found' }));
    }
    wastewaterData.splice(index, 1);
    return res(ctx.status(204));
  }),
];
