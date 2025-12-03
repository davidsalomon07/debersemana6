import usePostDetail from '../hooks/usePostDetail';
import { Link, useParams } from "react-router";

function DetallePost() {
  const { id: postId } = useParams();
  const { post, usuario, loading: cargando, error } = usePostDetail(postId);

  if (cargando) {
    return (
      <div className="cargando">
        <div className="spinner"></div>
        <p>Cargando detalles...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <h2>❌ Error</h2>
        <p>{error}</p>
      </div>
    );
  }

  if (!post) {
    return <div className="error">Post no encontrado</div>;
  }

  return (
    <div className="detalle-container">
      <Link to="/" className="boton-volver">← Volver a la lista</Link>

      <div className="detalle-post">
        <h2>{post.title}</h2>

        {usuario && (
          <div className="autor">
            <strong>Autor:</strong> {usuario.name} ({usuario.email})
          </div>
        )}

        <div className="contenido">
          <p>{post.body}</p>
        </div>
      </div>
    </div>
  );
}

export default DetallePost;
