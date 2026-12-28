import { useState, useEffect } from "react";
import apiClient from "../services/api-client";
import { CanceledError } from "axios";

export interface Platform {
  id: number;
  name: string;
  slug: string;
}

export interface Game {
  id: number;
  name: string; 
  background_image: string;
  parent_platforms: { platform: Platform }[];
  metacritic: number | null;
}

interface FetchGamesResponse {
    count: number;
    results: Game[];
}


const useGames = () => {
  const [games, setGames] = useState<Game[]>([]);   
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
    
  useEffect(() => {
    const controller = new AbortController();

    setIsLoading(true);
    apiClient.get<FetchGamesResponse>('/games', { signal: controller.signal })
      .then(response => {
        setGames(response.data.results);
        setIsLoading(false);
      })
      .catch(error => { 
        if(error instanceof CanceledError) return; // Ignore the error if it's due to request cancellation
        setError(error.message || 'Failed to fetch games');
        setIsLoading(false);
      });

      return () => controller.abort(); // Cleanup function to abort the request if the component unmounts
   }, []);

   return { games, error, isLoading };
}   

export default useGames;