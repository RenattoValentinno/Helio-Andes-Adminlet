import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

function PlanDetail() {
  const { id } = useParams();
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios
      .get(`http://localhost:3002/api/planes/${id}`)
      .then((response) => {
        setPlan(response.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="container mt-5">Cargando...</div>;
  if (error) return <div className="container mt-5">Error cargando plan.</div>;
  if (!plan) return <div className="container mt-5">Plan no encontrado.</div>;

  return (
    <div className="container mt-5">
      <Link to="/PlansList" className="btn btn-secondary mb-3">&larr; Volver a lista</Link>

      <div className="card shadow">
        <div className="card-body">
          <h2 className="card-title">{plan.nombre}</h2>
          <p className="text-muted">{plan.descripcion}</p>

          <hr />

          <h5>Detalles del Plan</h5>
          <ul className="list-group mb-3">
            <li className="list-group-item"><strong>Rango de potencia:</strong> {plan.rango_potencia}</li>
            <li className="list-group-item"><strong>Incluye:</strong> {plan.incluye}</li>
            <li className="list-group-item"><strong>Precio base:</strong> ${plan.precio_base}</li>
            <li className="list-group-item"><strong>Tiempo instalación:</strong> {plan.tiempo_instalacion}</li>
            <li className="list-group-item"><strong>Garantía:</strong> {plan.garantia}</li>
            <li className="list-group-item"><strong>Especificaciones técnicas:</strong> {plan.especificaciones_tecnicas}</li>
          </ul>

          <p className="fw-bold fs-5 text-success">Precio total: ${plan.precio_base}</p>
        </div>
      </div>
    </div>
  );
}

export default PlanDetail;
