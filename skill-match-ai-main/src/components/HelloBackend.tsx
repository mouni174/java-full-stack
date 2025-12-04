import React, { useEffect, useState } from "react";
import api from '@/lib/api';

// A simple component that fetches a message from the backend and renders it.
// It uses Vite's import.meta.env.VITE_API_URL if available, otherwise falls back to localhost:8081.
const HelloBackend: React.FC = () => {
  const [message, setMessage] = useState<string>("");

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);
    api
      .get('/hello')
      .then((res) => {
        if (!mounted) return;
        // If server returns plain text, axios parses it into res.data (string)
        setMessage(typeof res.data === 'string' ? res.data : JSON.stringify(res.data));
      })
      .catch((err) => {
        // log details for easier debugging: network error, Axios response or code
        try {
          console.error('HelloBackend axios error:', err?.toJSON ? err.toJSON() : err);
        } catch (e) {
          console.error('HelloBackend axios error (fallback):', err);
        }
        
        if (!mounted) return;
        const status = err?.response?.status;
        const statusText = err?.response?.statusText;
        setError(status ? `${status} ${statusText || ''} - ${err?.response?.data?.message || err.message}` : (err.message || 'An error occurred'));
      })
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="p-4 bg-surface rounded-lg border">
      <h3 className="text-lg font-medium mb-2">Message from Backend</h3>
      {loading ? (
        <p className="text-sm text-muted-foreground">Loading...</p>
      ) : error ? (
        <p className="text-sm text-destructive">Error: {error}</p>
      ) : (
        <p className="text-sm text-muted-foreground">{message || "(No message received yet)"}</p>
      )}
    </div>
  );
};

export default HelloBackend;
