import React, {useEffect, useState} from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { Card, CardContent } from '@mui/material';
import { getWasteWaterData } from '../services/waterAPIService';

const WaterQualityLineChart = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const fetchedData = await getWasteWaterData();
        if (Array.isArray(fetchedData)) {
          setData(fetchedData.filter(data => 
            data.worksName === 'BRUCE POWER INC. - DEVELOPMENT SERVICES A AND B' && 
            data.parameterName === 'AMMONIUM+AMMONIA, TOTAL   FILTER.REAC'
          ));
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
  }, []);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border rounded shadow">
          <p className="text-sm">{`${payload[0].payload.parameterName}`}</p>
          <p className="font-bold">{`${payload[0].value} ${payload[0].payload.unitOfMeasure}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <>
      {loading && <p>Loading...</p>}
      {error && <p>An error occured! {error}</p>} 

      <Card sx={{ minWidth: 275, flexGrow: 1 }}>
        <CardContent>

          <h2>BRUCE POWER - Ammonium/Ammonia Waste Water </h2>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={data}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="#ccc" />
              <XAxis dataKey="sampleDate" />
              <YAxis/>
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line type="monotone" dataKey="value" name={`${data[0]?.parameterName} (${data[0]?.unitOfMeasure})`}  stroke="#7874d8" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </>
  );
};

export default WaterQualityLineChart;
