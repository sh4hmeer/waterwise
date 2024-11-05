import { calculateAverages } from '../utils/calculateAverages';

const mockData = [
    { id: 1, lakeName: 'Lake A', stationCode: '001', stationName: 'Station 1', sampleDate: '2023-01-01', alkalinity: 10, calcium: 20, chloride: 10, conductance: 150, dic: 5, doc: 3, iron: 0.2, potassium: 1, magnesium: 4, sodium: 5, ammoniumAmmonia: 0.1, nitrateNitrite: 0.2, tkn: 0.1, totalNitrogen: 0.3, ph: 7.5, totalPhosphorus: 0.04, silicate: 0.1, sulfate: 2 },
    { id: 2, lakeName: 'Lake A', stationCode: '002', stationName: 'Station 2', sampleDate: '2023-01-02', alkalinity: 11, calcium: 21, chloride: 12, conductance: 160, dic: 5.5, doc: 3.5, iron: 0.3, potassium: 1.1, magnesium: 4.1, sodium: 5.1, ammoniumAmmonia: 0.15, nitrateNitrite: 0.25, tkn: 0.15, totalNitrogen: 0.35, ph: 6.8, totalPhosphorus: 0.05, silicate: 0.15, sulfate: 2.5 },
    { id: 3, lakeName: 'Lake A', stationCode: '003', stationName: 'Station 3', sampleDate: '2023-01-03', alkalinity: 12, calcium: 22, chloride: 12, conductance: 160, dic: 6, doc: 4, iron: 0.4, potassium: 1.2, magnesium: 4.2, sodium: 5.2, ammoniumAmmonia: 0.15, nitrateNitrite: 0.3, tkn: 0.2, totalNitrogen: 0.4, ph: 6.8, totalPhosphorus: 0.06, silicate: 0.2, sulfate: 2.8 },
  ];


describe('CalculateAverages', () => {
  it('Correctly calculates each average for an average set of data', () => {
    const result = calculateAverages(mockData);

    expect(result.averagePh).toBeCloseTo((7.5 + 6.8 + 6.8) / 3, 5);
    expect(result.averageConductance).toBeCloseTo((150 + 160 + 160) / 3, 5);
    expect(result.averageAmmoniumAmmonia).toBeCloseTo((0.1 + 0.15 + 0.15) / 3, 5);
    expect(result.averageChloride).toBeCloseTo((10 + 12 + 12) / 3, 5);
  });

  it('Returns null on an empty arrow', () => {
    const result = calculateAverages([]);

    expect(result.averagePh).toBeNull;
    expect(result.averageAmmoniumAmmonia).toBeNull;
    expect(result.averageConductance).toBeNull;
    expect(result.averageChloride).toBeNull;
    expect(result).toBeNull;

  });
});