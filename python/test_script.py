import pytest
from pytest import approx
import requests
from unittest.mock import patch, mock_open
from datetime import datetime
from script import (
    read_last_fetch_date,
    write_last_fetch_date,
    fetch_inland_lake_drinking_water_quality_data,
    fetch_stream_water_quality_data,  # Added stream water quality function
    fetch_wastewater_data,
    transform_data,
    transform_stream_water_quality_data,  # Added stream water quality transform function
    transform_wastewater_data,
    update_data_in_database,
    update_stream_water_quality_data_in_database,  # Added stream water quality update function
    update_wastewater_data_in_database,
    sync_water_quality,
    sync_stream_water_quality,  # Added stream water quality sync function
    sync_wastewater,
)


# Test reading the last fetch date from file
def test_read_last_fetch_date(mocker):
    mocker.patch("builtins.open", mock_open(read_data="2024-10-29"))
    assert read_last_fetch_date("fake_path") == "2024-10-29"


def test_read_last_fetch_date_file_not_found(mocker):
    mocker.patch("builtins.open", side_effect=FileNotFoundError)
    assert read_last_fetch_date("fake_path") is None


# Test writing the last fetch date to file
def test_write_last_fetch_date(mocker):
    m = mock_open()
    mocker.patch("builtins.open", m)
    write_last_fetch_date("fake_path", "2024-10-29")
    m.assert_called_once_with("fake_path", "w")
    m().write.assert_called_once_with("2024-10-29")


# Test fetching inland lake data with a successful response
def test_fetch_inland_lake_drinking_water_quality_data(mocker):
    mocker.patch(
        "requests.get",
        return_value=mocker.Mock(status_code=200, json=lambda: [{"sample": "data"}]),
    )
    data = fetch_inland_lake_drinking_water_quality_data()
    assert data == [{"sample": "data"}]


# Test fetching inland lake data with an exception
def test_fetch_inland_lake_drinking_water_quality_data_exception(mocker):
    mocker.patch("requests.get", side_effect=requests.exceptions.RequestException)
    data = fetch_inland_lake_drinking_water_quality_data()
    assert data == []


# Test fetching stream water quality data with a successful response
def test_fetch_stream_water_quality_data(mocker):
    mocker.patch(
        "requests.get",
        return_value=mocker.Mock(status_code=200, json=lambda: [{"sample": "data"}]),
    )
    data = fetch_stream_water_quality_data()
    assert data == [{"sample": "data"}]


# Test fetching stream water quality data with an exception
def test_fetch_stream_water_quality_data_exception(mocker):
    mocker.patch("requests.get", side_effect=requests.exceptions.RequestException)
    data = fetch_stream_water_quality_data()
    assert data == []


# Test fetching wastewater data with a successful response
def test_fetch_wastewater_data(mocker):
    mocker.patch(
        "requests.get",
        return_value=mocker.Mock(status_code=200, json=lambda: [{"sample": "data"}]),
    )
    data = fetch_wastewater_data()
    assert data == [{"sample": "data"}]


# Test fetching wastewater data with an exception
def test_fetch_wastewater_data_exception(mocker):
    mocker.patch("requests.get", side_effect=requests.exceptions.RequestException)
    data = fetch_wastewater_data()
    assert data == []


# Test transforming inland lake data
def test_transform_data():
    sample_data = [
        {
            "LAKE": "Lake X",
            "STN": "123",
            "STATION": "Station A",
            "SDATE": "01-Jan-24",
            "Gran Alkalinity (mg/L)": "10",
            "Ca (mg/L)": "20",
            "Cl (mg/L)": "30",
            "Specific conductance (mcS/cm at 25C)": "40",
            "DIC (mg/L)": "50",
            "DOC (mg/L)": "60",
            "Fe (mcg/L)": "0",
            "K (mg/L)": "70",
            "Mg (mg/L)": "80",
            "Na (mg/L)": "90",
            "NH4/NH3 (mcg/L)": "100",
            "NO3/NO2 (mcg/L)": "110",
            "TKN (mcg/L)": "120",
            "TN (mcg/L)": "130",
            "pH": "7.5",
            "TP (mcg/L)": "140",
            "SiO3 (mg/L)": "150",
            "SO4 (mg/L)": "160",
        }
    ]
    transformed = transform_data(sample_data)
    assert transformed[0]["lakeName"] == "Lake X"
    assert transformed[0]["calcium"] == approx(20.0, rel=1e-9)
    assert transformed[0]["ph"] == approx(7.5, rel=1e-9)


# Test transforming stream water quality data
def test_transform_stream_water_quality_data():
    sample_data = [
        {
            "\ufeffSTATION": "STATION A",
            "PARM_DESCRIPTION": "S123",
            "YEAR": 2016,
            "RESULT": 8.5,
        }
    ]
    transformed = transform_stream_water_quality_data(sample_data)
    assert transformed[0]["station"] == "STATION A"
    assert transformed[0]["parmDescription"] == "S123"
    assert transformed[0]["year"] == 2016
    assert transformed[0]["result"] == approx(8.5, rel=1e-9)


# Test transforming wastewater data
def test_transform_wastewater_data():
    sample_data = [
        {
            "\ufeffSECTOR": "Industry",
            "Works Name": "Works A",
            "Company Code": "123",
            "Municipality": "Town X",
            "SAMPLEDATE": "2024/01/01",
            "Control Point Name": "Point A",
            "Control Point ID": "456",
            "Parameter Name": "Param A",
            "Parameter Reported As": "mg/L",
            "Frequency": "Monthly",
            "Result Structure": "Single",
            "Component Type": "Type A",
            "Value": "10",
            "Unit of Measure": "mg/L",
            "Regulation": "Reg A",
        }
    ]
    transformed = transform_wastewater_data(sample_data)
    assert transformed[0]["sector"] == "Industry"
    assert transformed[0]["value"] == approx(10.0, rel=1e-9)


# Test updating data in the database with a successful response
def test_update_data_in_database(mocker):
    mocker.patch("requests.put", return_value=mocker.Mock(status_code=200))
    success, message = update_data_in_database([{"sample": "data"}])
    assert success is True


# Test updating stream water quality data in the database with a successful response
def test_update_stream_water_quality_data_in_database(mocker):
    mocker.patch("requests.put", return_value=mocker.Mock(status_code=200))
    success, message = update_stream_water_quality_data_in_database(
        [{"sample": "data"}]
    )
    assert success is True


# Test updating data in the database with an exception
def test_update_data_in_database_exception(mocker):
    mocker.patch("requests.put", side_effect=requests.exceptions.RequestException)
    success, message = update_data_in_database([{"sample": "data"}])
    assert success is False


# Test updating wastewater data in the database with a successful response
def test_update_wastewater_data_in_database(mocker):
    mocker.patch("requests.put", return_value=mocker.Mock(status_code=200))
    success, message = update_wastewater_data_in_database([{"sample": "data"}])
    assert success is True


# Test updating wastewater data in the database with an exception
def test_update_wastewater_data_in_database_exception(mocker):
    mocker.patch("requests.put", side_effect=requests.exceptions.RequestException)
    success, message = update_wastewater_data_in_database([{"sample": "data"}])
    assert success is False


# Test sync water quality function
def test_sync_water_quality(mocker):
    mocker.patch(
        "script.fetch_inland_lake_drinking_water_quality_data",
        return_value=[{"sample": "data"}],
    )
    mocker.patch("script.transform_data", return_value=[{"sample": "transformed data"}])
    mocker.patch(
        "script.update_data_in_database",
        return_value=(True, "Data updated successfully!"),
    )
    success, message = sync_water_quality()
    assert success is True


# Test sync stream water quality function
def test_sync_stream_water_quality(mocker):
    mocker.patch(
        "script.fetch_stream_water_quality_data", return_value=[{"sample": "data"}]
    )
    mocker.patch(
        "script.transform_stream_water_quality_data",
        return_value=[{"sample": "transformed data"}],
    )
    mocker.patch(
        "script.update_stream_water_quality_data_in_database",
        return_value=(True, "Data updated successfully!"),
    )
    success, message = sync_stream_water_quality()
    assert success is True


# Test sync wastewater function
def test_sync_wastewater(mocker):
    mocker.patch("script.fetch_wastewater_data", return_value=[{"sample": "data"}])
    mocker.patch(
        "script.transform_wastewater_data",
        return_value=[{"sample": "transformed data"}],
    )
    mocker.patch(
        "script.update_wastewater_data_in_database",
        return_value=(True, "Data updated successfully!"),
    )
    success, message = sync_wastewater()
    assert success is True
