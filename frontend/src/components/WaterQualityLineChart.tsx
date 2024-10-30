import React, {useEffect, useState} from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { Card, CardContent } from '@mui/material';
import { getWaterQualityData } from '../services/waterAPIService';

const WaterQualityLineChart = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const fetchedData = await getWaterQualityData();
        if (Array.isArray(fetchedData)) {
          setData(fetchedData.filter(data => data.lakeName === 'Blue Chalk Lake'));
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

  return (
    <>
      {loading && <p>Loading...</p>}
      {error && <p>An error occured! {error}</p>}

      <Card sx={{ minWidth: 275, flexGrow: 1 }}>
        <CardContent>

          <h2>Blue Chalk Lake Historical Water pH</h2>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={data}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="#ccc" />
              <XAxis dataKey="sampleDate" />
              <YAxis dataKey="ph"/>
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="ph" stroke="#7874d8" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </>
  );
};

export default WaterQualityLineChart;
