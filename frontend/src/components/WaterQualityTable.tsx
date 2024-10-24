import React, { useEffect, useState } from "react";
import { getWaterQualityData } from "../services/waterAPIService";
import '../styles/table.css';
import '../styles/buttons.css';
import { Alert, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";

const WaterQualityTable = () => {
  const [visibleData, setVisibleData] = useState<any[]>([]);
  const [data, setData] = useState<any[]>([]);
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [databaseUpdateTrigger, setDatabaseUpdateTrigger] = useState(0);

  const colHeaders = [
    "Lake Name",
    "Sample Date",
    "pH",
    "Conductance",
    "Alkalinity",
    "Chloride"
  ]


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
          {error && (
            <Alert severity="error">
              An error occured with displaying the data: {error}
            </Alert>
          )}

          {showAll && !loading && !error && visibleData.length >= 50 && (
            <div className="load-button-container">
              <button className="load-button" onClick={loadLess}>Collapse Data</button>
            </div>
          )}

          {visibleData && visibleData.length > 0 && ( 
            <TableContainer component={Paper} sx={{ mb: 2 }}>
              <Table stickyHeader aria-label="water quality table">
                <TableHead>
                  <TableRow>
                    {colHeaders.map((header, index) => (
                      <TableCell 
                      key={index}
                      sx={{
                        backgroundColor: '#333333',
                        color: 'white',
                        fontWeight: 'bold',
                        '&.MuiTableCell-stickyHeader': {
                          backgroundColor: '#333333',
                        }
                      }}
                      >
                        {header}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {visibleData.map((entry) => (
                    <TableRow key={entry.id}>
                      <TableCell>{entry.lakeName}</TableCell>
                      <TableCell>{entry.sampleDate}</TableCell>
                      <TableCell>{entry.ph}</TableCell>
                      <TableCell>{entry.conductance}</TableCell>
                      <TableCell>{entry.alkalinity}</TableCell>
                      <TableCell>{entry.chloride}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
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
            <Alert severity="info">
              Currently, there is no information to display for this table. Try again later.
            </Alert>
          )}
        </div>

      </>
    );

};

export default WaterQualityTable;