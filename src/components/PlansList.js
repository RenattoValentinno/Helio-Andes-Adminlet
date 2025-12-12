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

  if (loading) return <div className="container mt-5">Cargando planes...</div>;
  if (error) return <div className="container mt-5">Error cargando planes.</div>;

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Lista de Planes</h1>

      <div className="row">
        {planes.map((plan) => (
          <div className="col-md-4 mb-4" key={plan.id}>
            <div className="card shadow h-100">
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{plan.nombre}</h5>
                <p className="text-muted flex-grow-1">{plan.descripcion}</p>

                <div className="mt-3">
                  <p className="mb-2"><strong>Desde: ${plan.precio_base}</strong></p>
                  <Link
                    to={`/plans/${plan.id}`}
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
    </div>
  );
}

export default PlansList;
