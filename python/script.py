from decimal import Decimal
from datetime import datetime
import requests

API_URL = 'http://backend:8080/api/data/add'

WASTE_WATER_API_URL = 'http://backend:8080/api/wastewater/add'

DELETE_API_URL = 'http://backend:8080/api/data/deleteAll'

DELETE_WASTE_WATER_API_URL = 'http://backend:8080/api/wastewater/deleteAll'

def fetch_inland_lake_drinking_water_quality_data():
    try:
        response = requests.get(
            "https://cis-data-service.socs.uoguelph.ca/data/Inland_Lake_Drinking_Water_Quality",
            headers={"Apikey": "uP6FcMmkuIxVMtjKTvBHOgGd0echs38L3OuoPRTh_84wvIq2CR2w7A"},
        )

        response.raise_for_status()  # Raise error for bad status codes

        return response.json()
    except requests.exceptions.RequestException as e:
        print(f"Error fetching inland lake drinking water quality data: {e}")
        return []

def fetch_wastewater_data():
    try:
        response = requests.get(
            "https://cis-data-service.socs.uoguelph.ca/data/Industrial_Wastewater_By_Facility",
            headers={"Apikey": "uP6FcMmkuIxVMtjKTvBHOgGd0echs38L3OuoPRTh_84wvIq2CR2w7A"},
        )

        response.raise_for_status()  # Raise error for bad status codes

        return response.json()
    except requests.exceptions.RequestException as e:
        print(f"Error fetching wastewater data: {e}")
        return []

def transform_data(data):
    transformed_data = []

    for item in data:
        transformed_item = transform_data_entry(item)
        transformed_data.append(transformed_item)

    return transformed_data

def transform_wastewater_data(data):
    transformed_data = []
    
    for item in data:
        transformed_item = transform_wastewater_data_entry(item)
        transformed_data.append(transformed_item)

    return transformed_data

# Function to convert a single data entry
def transform_data_entry(entry):
    return {
        "lakeName": entry.get('LAKE'),
        "stationCode": entry.get('STN'),
        "stationName": entry.get('STATION'),
        "sampleDate": datetime.strptime(entry.get('SDATE'), '%d-%b-%y').strftime('%Y-%m-%d'),  # converting to YYYY-MM-DD format

        "alkalinity": float(entry.get('Gran Alkalinity (mg/L)')),
        "calcium": float(entry.get('Ca (mg/L)')),
        "chloride": float(entry.get('Cl (mg/L)')),
        "conductance": float(entry.get('Specific conductance (mcS/cm at 25C)')),
        "dic": float(entry.get('DIC (mg/L)')),
        "doc": float(entry.get('DOC (mg/L)')),
        "iron": float(entry.get('Fe (mcg/L)')) if entry.get('Fe (mcg/L)') else 0.0,
        "potassium": float(entry.get('K (mg/L)')),
        "magnesium": float(entry.get('Mg (mg/L)')),
        "sodium": float(entry.get('Na (mg/L)')),
        "ammoniumAmmonia": float(entry.get('NH4/NH3 (mcg/L)')),
        "nitrateNitrite": float(entry.get('NO3/NO2 (mcg/L)')),
        "tkn": float(entry.get('TKN (mcg/L)')),
        "totalNitrogen": float(entry.get('TN (mcg/L)')),
        "ph": float(entry.get('pH')),
        "totalPhosphorus": float(entry.get('TP (mcg/L)')),
        "silicate": float(entry.get('SiO3 (mg/L)')),
        "sulfate": float(entry.get('SO4 (mg/L)'))
    }

def transform_wastewater_data_entry(data):
    try:
        # Try parsing with the full date format first
        sample_date = datetime.strptime(data.get('SAMPLEDATE'), '%Y/%m/%d')
    except ValueError:
        # If it fails, try parsing with the year and month format
        sample_date = datetime.strptime(data.get('SAMPLEDATE'), '%Y/%m')

    transformed_data = {
        "sector": data.get('\ufeffSECTOR'),
        "worksName": data.get('Works Name'),
        "companyCode": data.get('Company Code'),
        "municipality": data.get('Municipality'),
        "sampleDate": sample_date.strftime('%Y-%m'),
        "controlPointName": data.get('Control Point Name'),
        "controlPointId": data.get('Control Point ID'),
        "parameterName": data.get('Parameter Name'),
        "parameterReportedAs": data.get('Parameter Reported As'),
        "frequency": data.get('Frequency'),
        "resultStructure": data.get('Result Structure'),
        "componentType": data.get('Component Type'),
        "value": float(Decimal(data.get('Value'))),
        "unitOfMeasure": data.get('Unit of Measure'),
        "regulation": data.get('Regulation')
    }
    
    return transformed_data

def add_to_database(data):
    try:
        for water_quality in data:
            response = requests.post(API_URL, json=water_quality)
            response.raise_for_status()  # Raise error for bad status codes

        return True, "Data added successfully!"
    except requests.exceptions.RequestException as e:
        return False, f"Error adding data to database: {e}"

def add_wastewater_data_to_database(data):
    try:
        for wastewater in data:
            response = requests.post(WASTE_WATER_API_URL, json=wastewater)
            response.raise_for_status()  # Raise error for bad status codes

        return True, "Data added successfully!"
    except requests.exceptions.RequestException as e:
        return False, f"Error adding data to database: {e}"

def delete_all_data():
    try:
        response = requests.delete(DELETE_API_URL)
        if response.status_code == 200:
            print("All data deleted successfully.")
        else:
            print(f"Failed to delete data. Status code: {response.status_code}")
            print(f"Response: {response.text}")
    except requests.exceptions.RequestException as e:
        print(f"An error occurred: {e}")

def delete_all_wastewater_data():
    try:
        response = requests.delete(DELETE_WASTE_WATER_API_URL)
        if response.status_code == 200:
            print("All data deleted successfully.")
        else:
            print(f"Failed to delete data. Status code: {response.status_code}")
            print(f"Response: {response.text}")
    except requests.exceptions.RequestException as e:
        print(f"An error occurred: {e}")

# Function to sync both datasets
def sync_water_quality():
    # Step 1: Fetch data from the data service
    water_quality_data = fetch_inland_lake_drinking_water_quality_data()
        
    # Step 2: Transform data to adhere to schema
    transformed_data = transform_data(water_quality_data)

    # Step 3: Add transformed data to the database
    return add_to_database(transformed_data)

def sync_wastewater():
    # Step 1: Fetch data from the data service
    wastewater_data = fetch_wastewater_data()
        
    # Step 2: Transform data to adhere to schema
    transformed_data = transform_wastewater_data(wastewater_data)
    
    # Step 3: Add transformed data to the database
    return add_wastewater_data_to_database(transformed_data)

if __name__ == '__main__':
    # Delete existing data first
    delete_all_data()
    delete_all_wastewater_data()

    # Run the sync tasks (this will be executed by the cron job)
    water_quality_success, water_quality_message = sync_water_quality()
    print(f"Water Quality Sync: {water_quality_message}")

    wastewater_success, wastewater_message = sync_wastewater()
    print(f"Wastewater Sync: {wastewater_message}")
