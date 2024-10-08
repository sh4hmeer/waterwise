import React, { useState }  from 'react';
import WaterQualityTable from './components/WaterQualityTable';

const App: React.FC = () => {

  return (
    <div
      className="App"
    >
      <h1>Watershed Quality and Industrial Discharge Dashboard</h1>
      <p>Maintaining safe and clean drinking water is an ever growing challenge. With the environmental industry struggling to track risk levels, 
        we will introduce WaterWise! WaterWise is a dashboard that will monitor and analyze industrial wastewater and 
        stream/lake water quality in relation to the quality of water at drinking inlets. 
        You can view graphs, data over various periods of time and post your own water quality risks within your community!
      </p>
      
      <h2>Water Quality Table</h2>
      <WaterQualityTable/>
    </div>
  );
};

export default App;
