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
          <div className="col-md-6 mb-4" key={servicio.id}>
            <div className="card shadow h-100">

              {/* Imagen */}
              <img
                src={servicio.imagen}
                className="card-img-top"
                alt={servicio.titulo}
                style={{ height: "250px", objectFit: "cover" }}
              />

              <div className="card-body">

                {/* Título y descripción */}
                <h4 className="card-title">{servicio.titulo}</h4>
                <p className="text-muted">{servicio.descripcion}</p>

                <hr />

                {/* Datos técnicos */}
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

                {/* Precio final */}
                <p className="fw-bold fs-5 text-success">
                  Precio total: ${servicio.precio_total}
                </p>

                {/* 🔵 BOTÓN DE DETALLE */}
                <Link
                  to={`/services/${servicio.id}`}
                  className="btn btn-primary w-100 mt-3"
                >
                  Ver detalle
                </Link>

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