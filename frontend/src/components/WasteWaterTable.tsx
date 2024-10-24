import React, { useEffect, useState } from "react";
import { getWasteWaterData} from "../services/waterAPIService";
import '../styles/table.css';
import '../styles/buttons.css';
import Alert from "@mui/material/Alert";
import TableContainer from "@mui/material/TableContainer";
import { Paper, Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material";

const WasteWaterTable = () => {
  const [visibleData, setVisibleData] = useState<any[]>([]);
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [databaseUpdateTrigger, setDatabaseUpdateTrigger] = useState(0);

  const colHeaders = [
    "Work Name",
    "Component Type",
    "Sample Date",
    "Sector",
    "Value",
    "Frequency"
  ]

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
                      <TableCell>{entry.worksName}</TableCell>
                      <TableCell>{entry.componentType}</TableCell>
                      <TableCell>{entry.sampleDate}</TableCell>
                      <TableCell>{entry.sector}</TableCell>
                      <TableCell>{`${entry.value} ${entry.unitOfMeasure}`}</TableCell>
                      <TableCell>{entry.frequency}</TableCell>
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

          {data.length <= 0 && !loading && !error && (
            <Alert severity="info">
              Currently, there is no information to display for this table. Try again later.
            </Alert>
          )}
        </div>
      </>
    );

};

export default WasteWaterTable;