import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function ServiceList() {
  const [servicios, setServicios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:3002/api/servicios")
      .then((response) => {
        console.log("Datos recibidos:", response.data);
        setServicios(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error al cargar servicios:", error);
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="container mt-5"><h2>Cargando servicios...</h2></div>;
  if (error) return <div className="container mt-5"><h2 className="text-danger">Error: {error}</h2></div>;

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Lista de Servicios</h1>
      {servicios.length === 0 ? (
        <p className="text-center">No hay servicios disponibles</p>
      ) : (
      <div className="row">
        {servicios.map((servicio) => (
          <div className="col-md-4 mb-4" key={servicio.id}>
            <div className="card shadow h-100">

              {/* Imagen */}
              <img
                src={servicio.imagen}
                className="card-img-top"
                alt={servicio.titulo}
                style={{ height: "250px", objectFit: "cover" }}
              />

              <div className="card-body d-flex flex-column">

                {/* Título y descripción */}
                <h5 className="card-title">{servicio.titulo}</h5>
                <p className="text-muted flex-grow-1">{servicio.descripcion}</p>

                {/* Información clave */}
                <div className="mb-3">
                  <div className="row text-center">
                    <div className="col-6">
                      <strong>{servicio.potencia_panel}W</strong><br />
                      <small className="text-muted">Potencia</small>
                    </div>
                    <div className="col-6">
                      <strong>{servicio.region}</strong><br />
                      <small className="text-muted">Región</small>
                    </div>
                  </div>
                </div>

                {/* Precio y garantía */}
                <div className="mt-auto">
                  <p className="mb-2">
                    <strong className="text-success fs-5">${servicio.precio_total}</strong>
                  </p>
                  <p className="mb-2">
                    <small className="text-muted">Garantía: {servicio.garantia}</small>
                  </p>

                  {/* 🔵 BOTÓN DE DETALLE */}
                  <Link
                    to={`/services/${servicio.id}`}
                    className="btn btn-primary w-100"
                  >
                    Ver detalles completos
                  </Link>
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>
      )}
    </div>
  );
}

export default ServiceList;