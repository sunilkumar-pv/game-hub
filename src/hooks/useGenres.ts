import { CanceledError } from "axios";
import { useState, useEffect } from "react";
import apiClient from "../services/api-client";
 
interface Genre{
    id: number;
    name: string;
}
interface FetchGenresResponse {
    count: number;
    results: Genre[];
}

const useGenres = () => {
  const [genres, setGenres] = useState<Genre[]>([]);   
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
    
  useEffect(() => {
    const controller = new AbortController();

    setIsLoading(true);
    apiClient.get<FetchGenresResponse>('/genres', { signal: controller.signal })
      .then(response => {
        setGenres(response.data.results);
        setIsLoading(false);
      })
      .catch(error => { 
        if(error instanceof CanceledError) return; // Ignore the error if it's due to request cancellation
        setError(error.message || 'Failed to fetch games');
        setIsLoading(false);
      });

      return () => controller.abort(); // Cleanup function to abort the request if the component unmounts
   }, []);

   return { genres, error, isLoading };
};

export default useGenres;