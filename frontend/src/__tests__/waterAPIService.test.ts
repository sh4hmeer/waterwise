import { 
    getWaterQualityData, 
    getWasteWaterData, 
    deleteAllWaterQualityData, 
    deleteAllWasteWaterData,
    retrieveWaterQualityDataFromDataService,
    retrieveWasteWaterDataFromDataService
  } from '../services/waterAPIService';
  import { WaterQualityPromise, WasteWaterPromise } from '../types/Promises';
  
  // Mock fetch globally
  global.fetch = jest.fn();
  
  describe('Water API Service', () => {
    beforeEach(() => {
      jest.resetAllMocks();
    });
  
    describe('getWaterQualityData', () => {
      it('should fetch water quality data successfully', async () => {
        const mockData: WaterQualityPromise[] = [
          { 
            id: 1,
            lakeName: "Lake of Shadows",
            stationCode: "LSH",
            stationName: "EDZ-01",
            sampleDate: "2024-08",
            alkalinity: 1.23,
            ammoniumAmmonia: 0.64,
            calcium: 1.28,
            chloride: 0,
            conductance: 123,
            dic: 456,
            doc: 789,
            iron: 0.001,
            magnesium: 9.93,
            nitrateNitrite: 2,
            ph: 7,
            potassium: 1.1,
            silicate: 2.2,
            sodium: 3.3,
            sulfate: 4.4,
            tkn: 5.5,
            totalNitrogen: 6.6,
            totalPhosphorus: 7.7,
          }
        ];
        (global.fetch as jest.Mock).mockResolvedValueOnce({
          ok: true,
          json: jest.fn().mockResolvedValueOnce(mockData),
        });
  
        const result = await getWaterQualityData();
        expect(result).toEqual(mockData);
        expect(global.fetch).toHaveBeenCalledWith('/api/data/all');
      });
  
      it('should return an empty array on error', async () => {
        (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));
  
        const result = await getWaterQualityData();
        expect(result).toEqual([]);
      });
    });
  
    describe('getWasteWaterData', () => {
      it('should fetch waste water data successfully', async () => {
        const mockData: WasteWaterPromise[] = [
          { 
            id: 1,
            companyCode: "TEX",
            componentType: "MAXIMUM",
            controlPointId: "ID",
            controlPointName: "Justin",
            frequency: "MONTHLY",
            municipality: "HERE",
            parameterName: "PARAM",
            parameterReportedAs: "REPORT",
            regulation: "NONE",
            resultStructure: "NONE",
            sampleDate: "2024-10",
            sector: "HERE",
            unitOfMeasure: "KG/D",
            value: 420,
            worksName: "Tex Mechanica",
          }
        ];
        (global.fetch as jest.Mock).mockResolvedValueOnce({
          ok: true,
          json: jest.fn().mockResolvedValueOnce(mockData),
        });
  
        const result = await getWasteWaterData();
        expect(result).toEqual(mockData);
        expect(global.fetch).toHaveBeenCalledWith('/api/wastewater/all');
      });
  
      it('should return an empty array on error', async () => {
        (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));
  
        const result = await getWasteWaterData();
        expect(result).toEqual([]);
      });
    });
  
    describe('deleteAllWaterQualityData', () => {
      it('should delete all water quality data successfully', async () => {
        (global.fetch as jest.Mock).mockResolvedValueOnce({
          ok: true,
          text: jest.fn().mockResolvedValueOnce('All data deleted'),
        });
  
        const result = await deleteAllWaterQualityData();
        expect(result).toBe('All data deleted');
        expect(global.fetch).toHaveBeenCalledWith('/api/data/deleteAll', { method: 'DELETE' });
      });
  
      it('should throw an error when deletion fails', async () => {
        (global.fetch as jest.Mock).mockResolvedValueOnce({
          ok: false,
          status: 500,
        });
  
        await expect(deleteAllWaterQualityData()).rejects.toThrow('HTTP error! Status: 500');
      });
    });
  
    describe('deleteAllWasteWaterData', () => {
      it('should delete all waste water data successfully', async () => {
        (global.fetch as jest.Mock).mockResolvedValueOnce({
          ok: true,
          text: jest.fn().mockResolvedValueOnce('All data deleted'),
        });
  
        const result = await deleteAllWasteWaterData();
        expect(result).toBe('All data deleted');
        expect(global.fetch).toHaveBeenCalledWith('/api/wastewater/deleteAll', { method: 'DELETE' });
      });
  
      it('should throw an error when deletion fails', async () => {
        (global.fetch as jest.Mock).mockResolvedValueOnce({
          ok: false,
          status: 500,
        });
  
        await expect(deleteAllWasteWaterData()).rejects.toThrow('HTTP error! Status: 500');
      });
    });
  
    describe('retrieveWaterQualityDataFromDataService', () => {
      it('should retrieve water quality data from data service successfully', async () => {
        (global.fetch as jest.Mock).mockResolvedValueOnce({
          ok: true,
          text: jest.fn().mockResolvedValueOnce('Data retrieved successfully'),
        });
  
        const result = await retrieveWaterQualityDataFromDataService();
        expect(result).toBe('Data retrieved successfully');
        expect(global.fetch).toHaveBeenCalledWith('/python-api/water-quality/sync', { method: 'POST' });
      });
  
      it('should throw an error when retrieval fails', async () => {
        (global.fetch as jest.Mock).mockResolvedValueOnce({
          ok: false,
          status: 500,
        });
  
        await expect(retrieveWaterQualityDataFromDataService()).rejects.toThrow('HTTP error! Status: 500');
      });
    });
  
    describe('retrieveWasteWaterDataFromDataService', () => {
      it('should retrieve waste water data from data service successfully', async () => {
        (global.fetch as jest.Mock).mockResolvedValueOnce({
          ok: true,
          text: jest.fn().mockResolvedValueOnce('Data retrieved successfully'),
        });
  
        const result = await retrieveWasteWaterDataFromDataService();
        expect(result).toBe('Data retrieved successfully');
        expect(global.fetch).toHaveBeenCalledWith('/python-api/wastewater/sync', { method: 'POST' });
      });
  
      it('should throw an error when retrieval fails', async () => {
        (global.fetch as jest.Mock).mockResolvedValueOnce({
          ok: false,
          status: 500,
        });
  
        await expect(retrieveWasteWaterDataFromDataService()).rejects.toThrow('HTTP error! Status: 500');
      });
    });
  });