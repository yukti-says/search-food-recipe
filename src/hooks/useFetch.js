import { useState, useEffect } from "react";

export default function useFetch(apiFunc, params) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchData = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await apiFunc(params);
      setData(res.meals || []);
      if (!res.meals) setError("No results found!");
    } catch {
      setError("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (params !== null) fetchData();
  }, [params]);

  return { data, loading, error, refetch: fetchData };
}
