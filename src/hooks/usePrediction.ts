import { useState } from 'react';
import { FeatureValues } from '@/components/FeatureInputs';

interface PredictionResult {
  outcome: string;
  probabilities: {
    Win: number;
    Draw: number;
    Loss: number;
  };
}

export const usePrediction = () => {
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);

  const makePrediction = async (
    homeTeam: string, 
    awayTeam: string, 
    matchDate: Date,
    features: FeatureValues
  ) => {
    setLoading(true);
    
    try {
      // Get the ngrok URL from localStorage
      const ngrokUrl = localStorage.getItem('ngrokServerUrl');
      
      if (!ngrokUrl) {
        throw new Error('Server URL not configured. Please set the ngrok URL in the info panel.');
      }
      
      // Prepare the request payload
      const payload = {
        homeTeam,
        awayTeam,
        matchDate: matchDate.toISOString(),
        ...features
      };
      
      console.log('Sending prediction request:', payload);
      
      // Make API call to the backend
      const response = await fetch(`${ngrokUrl}/api/football/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Server response error:', response.status, errorText);
        throw new Error(`Failed to get prediction from server: ${response.status} ${errorText}`);
      }
      
      const data = await response.json();
      console.log('Prediction response received:', data);
      
      // Validate response structure
      if (!data.prediction || !data.prediction.outcome || !data.prediction.probabilities) {
        console.error('Invalid response structure:', data);
        throw new Error('Invalid response format from server');
      }
      
      // Format the response to match our PredictionResult interface
      const result: PredictionResult = {
        outcome: data.prediction.outcome,
        probabilities: data.prediction.probabilities,
      };
      
      setPrediction(result);
      return result;
    } catch (error) {
      console.error('Prediction error:', error);
      // Don't set any prediction on error
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { prediction, loading, makePrediction };
};
