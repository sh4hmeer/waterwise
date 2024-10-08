const API_URL = '/api/data';
console.log('API_URL:', API_URL);  // Log the API URL

//TODO: Get a type in here for the promise
//TODO: Update api_url to be used in all loggings/calls
export const getCombinedData = async (): Promise<any> => {
    console.log('Fetching all notes from:', `/api/data/all`);  // Log the full endpoint
    try {
      const response = await fetch(`/api/data/all`);
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      console.log('API response:', data); // Log the response data
      return data;
    } catch (error) {
      console.error('Error fetching notes:', error);
      return [];
    }
};

export const deleteAllWaterData = async () => {
    console.log('Clearing Database at:', `${API_URL}/deleteAll`);  // Log the full endpoint and note data
    try {
      const response = await fetch(`${API_URL}/deleteAll`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data: string = await response.text();
      return data;
    } catch (error) {
      console.error('Error clearing database:', error);
      throw error;
    }
   };

export const retrieveWaterDataFromDataService = async () => {
    console.log('Retrieve notes from data service from:', `/python-api/water-quality/sync`);  // Log the full endpoint and data
    try {
      const response = await fetch('/python-api/water-quality/sync', {
        method: 'POST',
      });
      if (!response.ok) { 
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data: string = await response.text();
      console.log(response)
      return data;
    } catch (error) {
      console.error('Error fetching notes from data service:', error);
      throw error;
    }
};
  