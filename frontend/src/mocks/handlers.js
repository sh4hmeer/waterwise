import { http, HttpResponse } from 'msw';

// Define the handlers for the API endpoints
export const handlers = [
  // Handler for fetching water quality data
  http.get('/api/data/all', (req, res, ctx) => {
    return HttpResponse.json([
      {
        id: 1,
        lakeName: 'test lake 1',
        stationName: '03007754001',
        sampleDate: '2016-05-02',
        alkalinity: 5.61,
        calcium: 2.06,
        chloride: 0.27,
        conductance: 22.1,
        dic: 1.94,
        doc: 1.8,
        iron: 50.0,
        potassium: 0.31,
        magnesium: 0.56,
        sodium: 0.68,
        ammoniumAmmonia: 4.0,
        nitrateNitrite: 42.0,
        tkn: 163.0,
        totalNitrogen: 205.0,
        ph: 6.39,
        totalPhosphorus: 5.1,
        silicate: 0.66,
        sulfate: 3.3,
      },
      {
        id: 2,
        lakeName: 'test lake 2',
        stationName: '03007754002',
        sampleDate: '2017-06-15',
        alkalinity: 6.12,
        calcium: 2.55,
        chloride: 0.34,
        conductance: 18.9,
        dic: 2.05,
        doc: 2.1,
        iron: 45.0,
        potassium: 0.45,
        magnesium: 0.65,
        sodium: 0.75,
        ammoniumAmmonia: 3.5,
        nitrateNitrite: 39.0,
        tkn: 150.0,
        totalNitrogen: 190.0,
        ph: 6.75,
        totalPhosphorus: 4.8,
        silicate: 0.8,
        sulfate: 4.1,
      },
    ]);
  }),

  // Handler for fetching wastewater data
  http.get('/api/wastewater/all', (req, res, ctx) => {
    return HttpResponse.json([
      {
        id: 1,
        worksName: 'Central Water Treatment Plant',
        componentType: 'Nitrogen',
        sampleDate: '2024-10-05',
        sector: 'Industrial',
        value: 15.5,
        unitOfMeasure: 'mg/L',
        frequency: 'Monthly',
      },
      {
        id: 2,
        worksName: 'East River Water Facility',
        componentType: 'Phosphorus',
        sampleDate: '2024-10-12',
        sector: 'Agricultural',
        value: 7.8,
        unitOfMeasure: 'mg/L',
        frequency: 'Weekly',
      },
    ]);
  }),
];
