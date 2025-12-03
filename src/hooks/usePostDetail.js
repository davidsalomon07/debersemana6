import useFetch from './useFetch';
import { useState, useEffect } from 'react';

export default function usePostDetail(postId) {
  const { data: post, loading, error, fetchData, abort } = useFetch();
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    if (!postId) return;

    const cargar = async () => {
      try {
        const datosPost = await fetchData(`https://jsonplaceholder.typicode.com/posts/${postId}`);
        if (!datosPost) return;

        // fetch user but do not overwrite the stored post data (store = false)
        const datosUsuario = await fetchData(
          `https://jsonplaceholder.typicode.com/users/${datosPost.userId}`,
          {},
          false
        );

        if (datosUsuario) {
          setUsuario({ name: datosUsuario.name, email: datosUsuario.email });
        }
      } catch (err) {
        // error state is handled by useFetch
      }
    };

    cargar();

    return () => {
      abort();
    };
  }, [postId, fetchData, abort]);

  return { post, usuario, loading, error };
}
