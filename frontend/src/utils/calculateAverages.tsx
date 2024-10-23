export type Averages = {
    averagePh: number;
    averageConductance: number;
    averageAmmoniumAmmonia: number;
    averageChloride: number;
};

export interface Sample {
    id: number;
    lakeName: string;
    stationCode: string;
    stationName: string;
    sampleDate: string;
    alkalinity: number;
    calcium: number;
    chloride: number;
    conductance: number;
    dic: number;
    doc: number;
    iron: number;
    potassium: number;
    magnesium: number;
    sodium: number;
    ammoniumAmmonia: number;
    nitrateNitrite: number;
    tkn: number;
    totalNitrogen: number;
    ph: number;
    totalPhosphorus: number;
    silicate: number;
    sulfate: number;
}

export const calculateAverages = (data: Sample[]) => {
    console.log('testdata');
    console.log(data);
    const totalSamples = data.length;
    const totalPh = data.reduce((sum, sample) => sum + sample.ph, 0);
    const totalConductance = data.reduce((sum, sample) => sum + sample.conductance, 0);
    const totalAmmoniumAmmonia = data.reduce((sum, sample) => sum + sample.ammoniumAmmonia, 0);
    const totalChloride = data.reduce((sum, sample) => sum + sample.chloride, 0);

    const averagePh = totalPh / totalSamples;
    const averageConductance = totalConductance / totalSamples;
    const averageAmmoniumAmmonia = totalAmmoniumAmmonia / totalSamples;
    const averageChloride = totalChloride / totalSamples;

    return {
        averagePh,
        averageConductance,
        averageAmmoniumAmmonia,
        averageChloride
    };
};
