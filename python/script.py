from decimal import Decimal
from datetime import datetime
import requests
import logging

# Configure logging
logging.basicConfig(
    filename="/var/log/cron.log",
    level=logging.INFO,
    format="%(asctime)s - %(levelname)s - %(message)s",
)

API_URL = "http://backend:8080"

# Define the file path for the last fetch date
fetch_date_file = "last_fetch_date.txt"


# Function to read the last fetch date from a file
def read_last_fetch_date(file_path):
    try:
        with open(file_path, "r") as file:
            return file.read().strip()
    except FileNotFoundError:
        return None  # If the file doesn't exist, return None


# Function to write the new fetch date to a file
def write_last_fetch_date(file_path, fetch_date):
    with open(file_path, "w") as file:
        file.write(fetch_date)


last_fetch_date = read_last_fetch_date(fetch_date_file) or "2024-10-29"


def fetch_inland_lake_drinking_water_quality_data():
    try:
        url = (
            f"https://cis-data-service.socs.uoguelph.ca/data/Inland_Lake_Drinking_Water_Quality"
            f"?after={last_fetch_date}"
        )

        response = requests.get(
            url,
            headers={
                "Apikey": "uP6FcMmkuIxVMtjKTvBHOgGd0echs38L3OuoPRTh_84wvIq2CR2w7A"
            },
        )

        response.raise_for_status()  # Raise error for bad status codes

        return response.json()
    except requests.exceptions.RequestException as e:
        print(f"Error fetching inland lake drinking water quality data: {e}")
        return []


def fetch_wastewater_data():
    try:
        url = (
            f"https://cis-data-service.socs.uoguelph.ca/data/Industrial_Wastewater_By_Facility"
            f"?after={last_fetch_date}"
        )

        response = requests.get(
            url,
            headers={
                "Apikey": "uP6FcMmkuIxVMtjKTvBHOgGd0echs38L3OuoPRTh_84wvIq2CR2w7A"
            },
        )

        response.raise_for_status()  # Raise error for bad status codes

        return response.json()
    except requests.exceptions.RequestException as e:
        print(f"Error fetching wastewater data: {e}")
        return []


def fetch_stream_water_quality_data():
    try:
        url = (
            "https://cis-data-service.socs.uoguelph.ca/data/Stream_Water_Quality"
        )

        response = requests.get(
            url,
            headers={
                "Apikey": "uP6FcMmkuIxVMtjKTvBHOgGd0echs38L3OuoPRTh_84wvIq2CR2w7A"
            },
        )

        response.raise_for_status()  # Raise error for bad status codes
        
        return response.json()[0:50000]
    except requests.exceptions.RequestException as e:
        print(f"Error fetching stream water quality data: {e}")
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


def transform_stream_water_quality_data(data):
    transformed_data = []

    for item in data:
        transformed_item = transform_stream_water_quality_data_entry(item)
        transformed_data.append(transformed_item)

    return transformed_data


# Function to convert a single data entry
def transform_data_entry(entry):
    return {
        "lakeName": entry.get("LAKE"),
        "stationCode": entry.get("STN"),
        "stationName": entry.get("STATION"),
        "sampleDate": datetime.strptime(entry.get("SDATE"), "%d-%b-%y").strftime(
            "%Y-%m-%d"
        ),  # converting to YYYY-MM-DD format
        "alkalinity": float(entry.get("Gran Alkalinity (mg/L)")),
        "calcium": float(entry.get("Ca (mg/L)")),
        "chloride": float(entry.get("Cl (mg/L)")),
        "conductance": float(entry.get("Specific conductance (mcS/cm at 25C)")),
        "dic": float(entry.get("DIC (mg/L)")),
        "doc": float(entry.get("DOC (mg/L)")),
        "iron": float(entry.get("Fe (mcg/L)")) if entry.get("Fe (mcg/L)") else 0.0,
        "potassium": float(entry.get("K (mg/L)")),
        "magnesium": float(entry.get("Mg (mg/L)")),
        "sodium": float(entry.get("Na (mg/L)")),
        "ammoniumAmmonia": float(entry.get("NH4/NH3 (mcg/L)")),
        "nitrateNitrite": float(entry.get("NO3/NO2 (mcg/L)")),
        "tkn": float(entry.get("TKN (mcg/L)")),
        "totalNitrogen": float(entry.get("TN (mcg/L)")),
        "ph": float(entry.get("pH")),
        "totalPhosphorus": float(entry.get("TP (mcg/L)")),
        "silicate": float(entry.get("SiO3 (mg/L)")),
        "sulfate": float(entry.get("SO4 (mg/L)")),
    }


def transform_stream_water_quality_data_entry(entry):
    return {
        "station": entry.get("\ufeffSTATION"),
        "parmDescription": entry.get("PARM_DESCRIPTION"),
        "year": int(entry.get("YEAR")),
        "result": float(entry.get("RESULT")), 
    }


def transform_wastewater_data_entry(data):
    try:
        # Try parsing with the full date format first
        sample_date = datetime.strptime(data.get("SAMPLEDATE"), "%Y/%m/%d")
    except ValueError:
        # If it fails, try parsing with the year and month format
        sample_date = datetime.strptime(data.get("SAMPLEDATE"), "%Y/%m")

    transformed_data = {
        "sector": data.get("\ufeffSECTOR"),
        "worksName": data.get("Works Name"),
        "companyCode": data.get("Company Code"),
        "municipality": data.get("Municipality"),
        "sampleDate": sample_date.strftime("%Y-%m"),
        "controlPointName": data.get("Control Point Name"),
        "controlPointId": data.get("Control Point ID"),
        "parameterName": data.get("Parameter Name"),
        "parameterReportedAs": data.get("Parameter Reported As"),
        "frequency": data.get("Frequency"),
        "resultStructure": data.get("Result Structure"),
        "componentType": data.get("Component Type"),
        "value": float(Decimal(data.get("Value"))),
        "unitOfMeasure": data.get("Unit of Measure"),
        "regulation": data.get("Regulation"),
    }

    return transformed_data


def add_stream_water_quality_data_to_database(data):
    try:
        for stream_water_quality in data:
            response = requests.post(API_URL + "/api/stream-water-quality/add", json=stream_water_quality)
            response.raise_for_status()  # Raise error for bad status codes

        return True, "Stream water quality added successfully!"
    except requests.exceptions.RequestException as e:
        return False, f"Error adding data to database: {e}"


def delete_all_stream_water_quality_data():
    try:
        response = requests.delete(API_URL + "/api/stream-water-quality/deleteAll")
        if response.status_code == 200:
            print("All stream water quality data deleted successfully.")
        else:
            print(f"Failed to delete data. Status code: {response.status_code}")
            print(f"Response: {response.text}")
    except requests.exceptions.RequestException as e:
        print(f"An error occurred: {e}")


def update_data_in_database(data):
    try:
        for water_quality in data:
            response = requests.put(API_URL + "/api/data/update", json=water_quality)
            response.raise_for_status()  # Raise error for bad status codes

        return True, "Data updated successfully!"
    except requests.exceptions.RequestException as e:
        return False, f"Error updating data in database: {e}"


def update_wastewater_data_in_database(data):
    try:
        for wastewater in data:
            response = requests.put(API_URL + "/api/wastewater/update", json=wastewater)
            response.raise_for_status()  # Raise error for bad status codes

        return True, "Data updated successfully!"
    except requests.exceptions.RequestException as e:
        return False, f"Error updating data in database: {e}"


# Function to sync both datasets
def sync_water_quality():
    # Step 1: Fetch data from the data service
    water_quality_data = fetch_inland_lake_drinking_water_quality_data()

    # Step 2: Transform data to adhere to schema
    transformed_data = transform_data(water_quality_data)

    # Step 3: Update data in the database
    return update_data_in_database(transformed_data)


def sync_wastewater():
    # Step 1: Fetch data from the data service
    wastewater_data = fetch_wastewater_data()[0:1000]  # Maximum 1000 entries

    # Step 2: Transform data to adhere to schema
    transformed_data = transform_wastewater_data(wastewater_data)

    # Step 3: Update data in the database
    return update_wastewater_data_in_database(transformed_data)


def sync_stream_water_quality():
    # Step 1: Fetch data from the data service
    stream_water_quality = fetch_stream_water_quality_data()  # Maximum 50000 entries

    # Step 2: Transform data to adhere to schema
    transformed_data = transform_stream_water_quality_data(stream_water_quality)

    # Step 3: Add data to the database
    return add_stream_water_quality_data_to_database(transformed_data)


if __name__ == "__main__":
    logging.info("Script started.")

    # Delete data first
    delete_all_stream_water_quality_data()

    stream_water_quality_success, stream_water_quality_message = sync_stream_water_quality()
    logging.info(f"Stream Water Quality Sync: {stream_water_quality_message}")

    # Run the sync tasks (this will be executed by the cron job)
    water_quality_success, water_quality_message = sync_water_quality()
    logging.info(f"Water Quality Sync: {water_quality_message}")

    wastewater_success, wastewater_message = sync_wastewater()
    logging.info(f"Wastewater Sync: {wastewater_message}")

    # Update the last fetch date to today's date
    new_fetch_date = datetime.now().strftime("%Y-%m-%d")
    write_last_fetch_date(fetch_date_file, new_fetch_date)  # Save new date to file
