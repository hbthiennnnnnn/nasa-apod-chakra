import { useState } from "react";

const API_KEY = "ugWQfzyrUhUTsSGVvN1thmfw6mYkJeh16QeLZxaL"; 

export function useApod() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchApod = async (date?: string) => {
    try {
      setLoading(true);
      setError(null);
      setData(null);

      const url = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}${
        date ? `&date=${date}` : ""
      }`;

      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const json = await res.json();
      setData(json);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, fetchApod };
}
