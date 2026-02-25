import { useState } from 'react';
import { fetchPropertyDetails } from '../services/property';
import { ApiResponse } from '../types';

export const usePropertySearch = () => {
  const [loading, setLoading] = useState(false);
  const [apiResponse, setApiResponse] = useState<ApiResponse | null>(null);
  const backendApiUrl = import.meta.env.VITE_BACKEND_API_URL;

  const search = async (address: string) => {
    if (!address) {
      alert('Please enter an address');
      return;
    }

    try {
      setLoading(true);
      const data = await fetchPropertyDetails(backendApiUrl, address);
      setApiResponse(data);
    } catch (error) {
      setApiResponse({ providers: {}, error: 'Network error' });
      throw error;
      throw new Error('Network error');
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    apiResponse,
    search,
  };
};
