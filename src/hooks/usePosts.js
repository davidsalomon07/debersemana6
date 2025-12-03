import useFetch from './useFetch';
import { useEffect } from 'react';

export default function usePosts(limit = 10) {
  const { data, loading, error, fetchData } = useFetch();

  useEffect(() => {
    fetchData(`https://jsonplaceholder.typicode.com/posts?_limit=${limit}`)
      .catch(() => {
        // error handled in hook
      });
  }, [fetchData, limit]);

  return { posts: data || [], loading, error };
}
