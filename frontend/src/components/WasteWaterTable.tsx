import React, { useEffect, useState } from "react";
import { getWasteWaterData} from "../services/waterAPIService";
import '../styles/table.css';
import '../styles/buttons.css';

const WasteWaterTable = () => {
  const [visibleData, setVisibleData] = useState<any[]>([]);
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);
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

  //fetches the data from the BE/DB for waste water
  useEffect(() => {
      const fetchData = async () => {
        try {
          setLoading(true)
          const fetchedData = await getWasteWaterData();
          if (Array.isArray(fetchedData)) {
            setData(fetchedData);
            setVisibleData(fetchedData.slice(0,50));
          } else {
            setError('Failed to fetch notes');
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
        <h2>Waste Water Table</h2>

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
                  <th className="table-header">Work Name</th>
                  <th className="table-header">Component Type</th>
                  <th className="table-header">Sample Date</th>
                  <th className="table-header">Sector</th>
                  <th className="table-header">Value</th>
                  <th className="table-header">Frequency</th>
                </tr>
              </thead>
              <tbody>
                {visibleData.map((entry) => (
                  <tr key={entry.id}>
                    <td className="table-cell">{entry.worksName}</td>
                    <td className="table-cell">{entry.componentType}</td>
                    <td className="table-cell">{entry.sampleDate}</td>
                    <td className="table-cell">{entry.sector}</td>
                    <td className="table-cell">{`${entry.value}\n${entry.unitOfMeasure}`}</td>
                    <td className="table-cell">{entry.frequency}</td>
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

          {data.length <= 0 && !loading && !error && (
            <p>Sorry! There's currently no data to display. Try pulling some by clicking the above button!</p>
          )}
        </div>
      </>
    );

};

export default WasteWaterTable;