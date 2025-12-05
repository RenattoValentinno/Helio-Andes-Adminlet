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
          <div className="col-md-6 mb-4" key={plan.id}>
            <div className="card shadow h-100">
              <div className="card-body">
                <h4 className="card-title">{plan.nombre}</h4>
                <p className="text-muted">{plan.descripcion}</p>

                <hr />

                <h5>Características</h5>
                <ul className="list-group mb-3">
                  <li className="list-group-item"><strong>Rango de potencia:</strong> {plan.rango_potencia}</li>
                  <li className="list-group-item"><strong>Incluye:</strong> {plan.incluye}</li>
                  <li className="list-group-item"><strong>Precio base:</strong> ${plan.precio_base}</li>
                  <li className="list-group-item"><strong>Tiempo instalación:</strong> {plan.tiempo_instalacion}</li>
                  <li className="list-group-item"><strong>Garantía:</strong> {plan.garantia}</li>
                </ul>

                <Link
                  to={`/plans/${plan.id}`}
                  className="btn btn-primary w-100 mt-3"
                >
                  Ver detalle
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PlansList;
