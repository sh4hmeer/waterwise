import { http, HttpResponse } from 'msw';

export const handlers = [
  http.get('/api/data/all', (req, res) => {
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
    ]);
  }),
];
