import React, { useEffect, useState } from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import { getWaterQualityData } from '../services/waterAPIService';
import { calculateAverages, Averages } from '../utils/calculateAverages';

const HorizontalCards: React.FC = () => {
  const [averages, setAverages] = useState<Averages | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const fetchedData = await getWaterQualityData();
        if (Array.isArray(fetchedData)) {
          setAverages(calculateAverages(fetchedData));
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
    <Box display="flex" justifyContent="space-between" flexWrap="wrap" gap={2}>
      {
        averages && (
          <>
            <Card sx={{ minWidth: 275, flexGrow: 1 }}>
            <CardContent>
              <Typography variant="h5">Average pH</Typography>
              <Typography variant="h6" color="text.secondary">
                {averages.averagePh.toFixed(2)}
              </Typography>
            </CardContent>
            </Card>
            <Card sx={{ minWidth: 275, flexGrow: 1 }}>
            <CardContent>
              <Typography variant="h5">Average Conductance</Typography>
              <Typography variant="h6" color="text.secondary">
                {averages.averageConductance.toFixed(2)}
              </Typography>
            </CardContent>
            </Card>
            <Card sx={{ minWidth: 275, flexGrow: 1 }}>
            <CardContent>
              <Typography variant="h5">Average AmmoniumAmmonia</Typography>
              <Typography variant="h6" color="text.secondary">
                {averages.averageAmmoniumAmmonia.toFixed(2)}
              </Typography>
            </CardContent>
            </Card>
            <Card sx={{ minWidth: 275, flexGrow: 1 }}>
            <CardContent>
              <Typography variant="h5">Average Chloride</Typography>
              <Typography variant="h6" color="text.secondary">
                {averages.averageChloride.toFixed(2)}
              </Typography>
            </CardContent>
            </Card>
          </>          
        )
      }

      {loading && <p>Loading...</p>}
      {error && <p>An error occured! {error}</p>}
    </Box>
  );
};

export default HorizontalCards;
