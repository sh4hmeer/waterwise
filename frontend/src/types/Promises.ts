export interface WaterQualityPromise {
    id: number;
    lakeName: string;
    stationCode: string;
    stationName: string;
    sampleDate: string;
    alkalinity: number;
    ammoniumAmmonia: number;
    calcium: number;
    chloride: number;
    conductance: number;
    dic: number;
    doc: number;
    iron: number;
    magnesium: number;
    nitrateNitrite: number;
    ph: number;
    potassium: number;
    silicate: number;
    sodium: number;
    sulfate: number;
    tkn: number;
    totalNitrogen: number;
    totalPhosphorus: number;
}

export interface WasteWaterPromise {
    id: number;
    companyCode: string;
    componentType: string;
    controlPointId: string;
    controlPointName: string;
    frequency: string;
    municipality: string;
    parameterName: string;
    parameterReportedAs: string;
    regulation: string;
    resultStructure: string;
    sampleDate: string;
    sector: string;
    unitOfMeasure: string;
    value: number;
    worksName: string;
}

export interface StreamWaterPromise {
    id: number;
    station: string;
    parmDescription: string;
    year: number;
    result: number;
}
