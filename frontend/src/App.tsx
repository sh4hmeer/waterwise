import React, { useState } from 'react';
import { Box } from '@mui/material';
import WaterQualityTable from './components/WaterQualityTable';
import WasteWaterTable from './components/WasteWaterTable';
import WaterQualityLineChart from './components/WaterQualityLineChart';
import HorizontalCards from './components/HorizontalCards';
import './styles/buttons.css';
import './styles/text.css'; // Ensure this file is imported
import WasteWaterLineChart from './components/WasteWaterLineChart';

const App: React.FC = () => {
  const [selectedOption, setselectedOption] = useState<string>("");

  return (
    <div className="App" style={{ backgroundColor: '#d0d0d0', minHeight: '100vh' }}>
      <Box sx={{ p: 1 }}> 
        <span>
          <h1 className='main-header'>Watershed Quality and Industrial Discharge Dashboard</h1>
        </span>

        <p className="blue-box">Maintaining safe and clean drinking water is an ever-growing challenge. With the environmental industry struggling to track risk levels, 
          we will introduce WaterWise! WaterWise is a dashboard that will monitor and analyze industrial wastewater and 
          stream/lake water quality in relation to the quality of water at drinking inlets. 
          You can view graphs, data over various periods of time and post your own water quality risks within your community!
        </p>

        <br />
        
        {!selectedOption && (
          <p data-testid="to-get-started-text">
            To get started, select one of the following graphs or tables to view!
          </p>
        )}
        {/* Buttons to flip between tables */}
        <button onClick={() => setselectedOption("waterQuality")} className='main-button'>Water Quality Table</button>
        <button onClick={() => setselectedOption("wasteWater")} className='main-button'>Waste Water Table</button>
        <button onClick={() => setselectedOption("WaterQualityChart")} className='main-button'>Water Quality Chart</button>
        <button onClick={() => setselectedOption("WasteWaterChart")} className='main-button'>Waste Water Chart</button>

        {selectedOption && (
          <br />
        )}

        {selectedOption === "wasteWater" && <WasteWaterTable />}
        {selectedOption === "waterQuality" && <WaterQualityTable />}
        
        {selectedOption === "WaterQualityChart" && (
          <>
            <Box sx={{ mt: 2 }}></Box>
            <HorizontalCards />
            <WaterQualityLineChart />
          </>
        )}
        {selectedOption === "WasteWaterChart" && (
          <>
            <Box sx={{ mt: 2 }}></Box>
            <HorizontalCards />
            <WasteWaterLineChart />
          </>
        )}
      </Box>
    </div>
  );
};

export default App;