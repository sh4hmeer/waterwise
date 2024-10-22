import React, { useEffect, useState } from "react";
import { getWaterQualityData } from "../services/waterAPIService";
import '../styles/table.css';
import '../styles/buttons.css';

const WaterQualityTable = () => {
  const [visibleData, setVisibleData] = useState<any[]>([]);
  const [data, setData] = useState<any[]>([]);
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [databaseUpdateTrigger, setDatabaseUpdateTrigger] = useState(0);

  const loadMore = () => {
    setShowAll(true);
    setVisibleData(data);
  };

  const loadLess = () => {
    setShowAll(false);
    setVisibleData(data.slice(0,50));
  };

  //fetches the data from the BE/DB
  useEffect(() => {
      const fetchData = async () => {
        try {
          setLoading(true)
          const fetchedData = await getWaterQualityData();
          if (Array.isArray(fetchedData)) {
            setData(fetchedData);
            setVisibleData(fetchedData.slice(0, 50));
          } else {
            setError('Failed to fetch data');
          }
        } catch (err) {
          setError('Failed to fetch data');
          console.error('Error fetching data:', err);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }, [databaseUpdateTrigger]);

    return (
      <>
        <h2>Water Quality Table</h2>
        
        <div className="table-container">
          {loading && <p>Loading...</p>}
          {error && <p>An error occured! {error}</p>}

          {showAll && !loading && !error && visibleData.length >= 50 && (
            <div className="load-button-container">
              <button className="load-button" onClick={loadLess}>Collapse Data</button>
            </div>
          )}

          {visibleData && visibleData.length > 0 && ( 
            <table className="table-water-quality">
              <thead>
                <tr>
                  <th className="table-header">Lake Name</th>
                  <th className="table-header">Sample Date</th>
                  <th className="table-header">pH</th>
                  <th className="table-header">Conductance</th>
                  <th className="table-header">Alkalinity</th>
                  <th className="table-header">Chloride</th>
                </tr>
              </thead>
              <tbody>
                {visibleData.map((entry) => (
                  <tr key={entry.id}>
                    <td className="table-cell">{entry.lakeName}</td>
                    <td className="table-cell">{entry.sampleDate}</td>
                    <td className="table-cell">{entry.ph}</td>
                    <td className="table-cell">{entry.conductance}</td>
                    <td className="table-cell">{entry.alkalinity}</td>
                    <td className="table-cell">{entry.chloride}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {!showAll && !loading && !error && visibleData.length >= 50 && (
            <div className="load-button-container">
              <button className="load-button" onClick={loadMore}>Load All Data</button>
            </div>
          )}
          
          {showAll && !loading && !error && visibleData.length >= 50 && (
            <div className="load-button-container">
              <button className="load-button" onClick={loadLess}>Collapse Data</button>
            </div>
          )}
          
          {data.length <= 0 && !loading && !error &&(
            <p>Sorry! There's currently no data to display. Try pulling some by clicking the above button!</p>
          )}
        </div>

      </>
    );

};

export default WaterQualityTable;