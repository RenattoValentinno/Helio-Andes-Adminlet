import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function PlansList() {
  const [planes, setPlanes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios
      .get("http://localhost:3002/api/planes")
      .then((response) => {
        setPlanes(response.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-12 text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="sr-only">Cargando...</span>
          </div>
          <p className="mt-2 text-muted">Cargando planes disponibles...</p>
        </div>
      </div>
    </div>
  );

  if (error) return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-12">
          <div className="alert alert-danger text-center">
            <h4><i className="icon fas fa-ban"></i> Error al cargar planes</h4>
            <p>No se pudieron cargar los planes. Por favor, intenta nuevamente más tarde.</p>
            <button className="btn btn-outline-danger" onClick={() => window.location.reload()}>
              <i className="fas fa-redo"></i> Reintentar
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="container mt-5">
      <div className="row mb-4">
        <div className="col-12">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><a href="/">Inicio</a></li>
              <li className="breadcrumb-item active" aria-current="page">Planes</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-12">
          <h1 className="text-center mb-3">Nuestros Planes Solares</h1>
          <p className="text-center text-muted">Descubre nuestros planes de instalación de paneles solares adaptados a tus necesidades</p>
        </div>
      </div>

      <div className="row">
        {planes.map((plan) => (
          <div className="col-md-4 mb-4" key={plan.id}>
            <div className="card shadow h-100 border-0">
              <div className="card-body d-flex flex-column text-center">
                <div className="mb-3">
                  <i className="fas fa-solar-panel text-warning" style={{fontSize: '3rem'}}></i>
                </div>
                <h5 className="card-title text-primary">{plan.nombre}</h5>
                <p className="text-muted flex-grow-1">{plan.descripcion}</p>

                <div className="mt-3">
                  <div className="bg-light p-3 rounded mb-3">
                    <h4 className="text-success mb-0">
                      <i className="fas fa-dollar-sign"></i> {plan.precio_base}
                    </h4>
                    <small className="text-muted">Precio base</small>
                  </div>
                  <Link
                    to={`/plans/${plan.id}`}
                    className="btn btn-primary w-100"
                  >
                    <i className="fas fa-eye mr-1"></i> Ver detalles completos
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PlansList;
