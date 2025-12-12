import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

function ServiceDetail() {
  const { id } = useParams();
  const [servicio, setServicio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios
      .get(`http://localhost:3002/api/servicios/${id}`)
      .then((response) => {
        setServicio(response.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="container mt-5">Cargando...</div>;
  if (error) return <div className="container mt-5">Error cargando servicio.</div>;
  if (!servicio) return <div className="container mt-5">Servicio no encontrado.</div>;

  return (
    <div className="container mt-5">
      <Link to="/ServiceList" className="btn btn-secondary mb-3">&larr; Volver a lista</Link>

      <div className="card shadow">
        {servicio.imagen && (
          <img
            src={servicio.imagen}
            className="card-img-top"
            alt={servicio.titulo}
            style={{ height: "350px", objectFit: "cover" }}
          />
        )}

        <div className="card-body">
          <h2 className="card-title">{servicio.titulo}</h2>
          <p className="text-muted">{servicio.descripcion}</p>

          <hr />

          <h5>Datos técnicos</h5>
          <ul className="list-group mb-3">
            <li className="list-group-item"><strong>Potencia panel:</strong> {servicio.potencia_panel} W</li>
            <li className="list-group-item"><strong>Cantidad paneles:</strong> {servicio.cantidad_paneles}</li>
            <li className="list-group-item"><strong>Inversor:</strong> ${servicio.inversor}</li>
            <li className="list-group-item"><strong>Batería:</strong> ${servicio.bateria}</li>
            <li className="list-group-item"><strong>Cantidad baterías:</strong> {servicio.cantidad_baterias}</li>
            <li className="list-group-item"><strong>Estruct./Cableado:</strong> ${servicio.estructura_cableado}</li>
            <li className="list-group-item"><strong>Instalación base:</strong> ${servicio.instalacion_base}</li>
            <li className="list-group-item"><strong>Peso envío:</strong> {servicio.peso_envio} kg</li>
            <li className="list-group-item"><strong>Tipo de techo:</strong> {servicio.tipo_techo}</li>
            <li className="list-group-item"><strong>Región:</strong> {servicio.region}</li>
            <li className="list-group-item"><strong>Complejidad:</strong> {servicio.complejidad}</li>
            <li className="list-group-item"><strong>Subsidio:</strong> {servicio.subsidio}</li>
            <li className="list-group-item"><strong>Método envío:</strong> {servicio.envio}</li>
            <li className="list-group-item"><strong>Garantía:</strong> {servicio.garantia}</li>
            <li className="list-group-item"><strong>Plan de pago:</strong> {servicio.plan_pago}</li>
            <li className="list-group-item"><strong>Tipo de pie:</strong> {servicio.tipo_pie}</li>
            <li className="list-group-item"><strong>Valor pie:</strong> {servicio.valor_pie}%</li>
          </ul>

          <p className="fw-bold fs-5 text-success">Precio total: ${servicio.precio_total}</p>
        </div>
      </div>
    </div>
  );
}

export default ServiceDetail;
