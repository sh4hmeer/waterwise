CREATE DATABASE IF NOT EXISTS template_db; -- temporarily creating db in here as there is no .yml file yet
use template_db;


CREATE TABLE if NOT EXISTS water_quality (
    id int auto_increment comment 'Primary Key'
        primary key,
    lake_name VARCHAR(100),  -- Name of the lake where the sample was taken
    --station_code VARCHAR(50),  -- Station code for the sampling point. Marked as extraneous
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

CREATE TABLE IF NOT EXISTS industrial_wastewater (
    id INT AUTO_INCREMENT COMMENT 'Primary Key' PRIMARY KEY,
    sector VARCHAR(100),  -- Industrial sector of the facility
    works_name VARCHAR(100),  -- Name of the industrial facility
    --company_code VARCHAR(50),  -- Unique code for the company. Marked as extraneous
    municipality VARCHAR(100),  -- Municipality where the facility is located
    sample_date DATE,  -- Date when the wastewater sample was taken
    control_point_name VARCHAR(100),  -- Name of the sampling location within the facility
    --control_point_id VARCHAR(50),  -- Unique ID for the control point. Marked as extraneous
    parameter_name VARCHAR(100),  -- Pollutant or substance being measured
    parameter_reported_as VARCHAR(50),  -- How the parameter is expressed
    frequency VARCHAR(50),  -- Frequency of sample collection
    --result_structure VARCHAR(100),  -- Structure or format of the result. Marked as extraneous
    component_type VARCHAR(50),  -- Type of component in the wastewater (e.g., dissolved solids)
    value DECIMAL(10, 2),  -- Measured value of the parameter
    unit_of_measure VARCHAR(50),  -- Unit of measurement for the value
    regulation VARCHAR(100)  -- Applicable regulatory standard or limit
);


CREATE TABLE IF NOT EXISTS stream_water_quality (
    id INT AUTO_INCREMENT PRIMARY KEY,  -- Primary Key
    station VARCHAR(100) NOT NULL,  -- station where the sample was collected
    parm_description VARCHAR(255),  -- description of the parameter being measured
    year INT NOT NULL,  -- Year of sample collection
    result DECIMAL(10, 2)  -- Measured result of the parameter
);



ALTER TABLE water_quality DROP COLUMN IF EXISTS station_code;
ALTER TABLE industrial_wastewater DROP COLUMN IF EXISTS company_code;
ALTER TABLE industrial_wastewater DROP COLUMN IF EXISTS control_point_id;
ALTER TABLE industrial_wastewater DROP COLUMN IF EXISTS result_structure; add back result_structure column
