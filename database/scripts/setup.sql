CREATE DATABASE IF NOT EXISTS template_db; -- temporarily creating db in here as there is no .yml file yet
use template_db;

CREATE TABLE if NOT EXISTS water_quality (
    id int auto_increment comment 'Primary Key'
        primary key,
    lake_name VARCHAR(100),  -- Name of the lake where the sample was taken
    station_code VARCHAR(50),  -- Station code for the sampling point
    station_name VARCHAR(100),  -- Specific name or details of the station
    sample_date DATE,  -- Sample date in YYYY-MM-DD format
    alkalinity DECIMAL(10, 2),  -- Gran Alkalinity (mg/L)
    calcium DECIMAL(10, 2),  -- Calcium (mg/L)
    chloride DECIMAL(10, 2),  -- Chloride (mg/L)
    conductance DECIMAL(10, 2),  -- Specific Conductance (µS/cm at 25°C)
    dic DECIMAL(10, 2),  -- Dissolved Inorganic Carbon (mg/L)
    doc DECIMAL(10, 2),  -- Dissolved Organic Carbon (mg/L)
    iron DECIMAL(10, 2),  -- Iron (µg/L)
    potassium DECIMAL(10, 2),  -- Potassium (mg/L)
    magnesium DECIMAL(10, 2),  -- Magnesium (mg/L)
    sodium DECIMAL(10, 2),  -- Sodium (mg/L)
    ammonium_ammonia DECIMAL(10, 2),  -- Ammonium/Ammonia (mg/L)
    nitrate_nitrite DECIMAL(10, 2),  -- Nitrate/Nitrite (µg/L)
    tkn DECIMAL(10, 2),  -- Total Kjeldahl Nitrogen (mg/L)
    total_nitrogen DECIMAL(10, 2),  -- Total Nitrogen (mg/L)
    ph DECIMAL(5, 2),  -- pH level
    total_phosphorus DECIMAL(10, 2),  -- Total Phosphorus (µg/L)
    silicate DECIMAL(10, 2),  -- Silicate (mg/L)
    sulfate DECIMAL(10, 2)  -- Sulfate (mg/L)
);
