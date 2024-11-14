INSERT INTO industrial_wastewater (
    sector, works_name, municipality, sample_date, control_point_name, 
    parameter_name, parameter_reported_as, frequency, component_type, 
    "value", unit_of_measure, regulation
) VALUES 
('Manufacturing', 'ABC Manufacturing Co.', 'Guelph', '2024-01-15', 'Discharge Point A', 
 'pH', 'pH units', 'Monthly', 'Chemical', 7.5, 'pH', 'EPA Standard'),

('Food Processing', 'Healthy Foods Ltd.', 'Toronto', '2024-02-10', 'Effluent Outlet', 
 'BOD', 'Biological Oxygen Demand', 'Weekly', 'Organic', 25.3, 'mg/L', 'Ontario Regulation 560/94'),

('Pharmaceuticals', 'MedPlus Pharmaceuticals', 'Mississauga', '2024-03-12', 'Treatment Plant Inlet', 
 'Ammonia', 'Total Ammonia Nitrogen', 'Daily', 'Nitrogen Compound', 3.8, 'mg/L', 'Federal Regulation XYZ'),

('Automotive', 'AutoParts Ltd.', 'Hamilton', '2024-04-18', 'Primary Tank', 
 'Suspended Solids', 'TSS', 'Biweekly', 'Physical', 120.0, 'mg/L', 'Ontario Regulation 347'),

('Textile', 'FabricWorks', 'Waterloo', '2024-05-20', 'Secondary Clarifier', 
 'Chemical Oxygen Demand', 'COD', 'Monthly', 'Organic', 75.5, 'mg/L', 'EPA Standard');

