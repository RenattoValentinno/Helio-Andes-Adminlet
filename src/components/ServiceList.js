import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function ServiceList() {
  const [servicios, setServicios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Función para obtener la imagen local según el servicio
  const getServiceImage = (titulo) => {
    console.log('Título del servicio recibido:', titulo);

    // Normalizar el título para comparación
    const tituloNormalizado = titulo?.toLowerCase().trim();
    console.log('Título normalizado:', tituloNormalizado);

    let image = '/HA.png'; // default

    if (tituloNormalizado?.includes('casas') || tituloNormalizado?.includes('residencial')) {
      image = '/paneles-solares-casas-3.jpg';
    } else if (tituloNormalizado?.includes('comercial') || tituloNormalizado?.includes('empresa')) {
      image = '/paneles comerciales.jpg';
    } else if (tituloNormalizado?.includes('autónomo') || tituloNormalizado?.includes('autonomo') || tituloNormalizado?.includes('sistema')) {
      image = '/sistema autonomo.jpg';
    }

    console.log('Imagen seleccionada:', image);
    return image;
  };

  // Función para obtener descripción de región
  const getRegionDescription = (region) => {
    const regionDescriptions = {
      'Metropolitana': 'Región Metropolitana - Mayor demanda',
      'Valparaíso': 'Región de Valparaíso - Costa central',
      'Biobío': 'Región del Biobío - Zona sur',
      'Maule': 'Región del Maule - Valle central',
      'Antofagasta': 'Región de Antofagasta - Norte grande'
    };
    return regionDescriptions[region] || `Región ${region} - Servicio disponible`;
  };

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

  if (loading) return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-12 text-center">
          <div className="spinner-border text-success" role="status">
            <span className="sr-only">Cargando...</span>
          </div>
          <p className="mt-2 text-muted">Cargando servicios disponibles...</p>
        </div>
      </div>
    </div>
  );

  if (error) return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-12">
          <div className="alert alert-danger text-center">
            <h4><i className="icon fas fa-ban"></i> Error al cargar servicios</h4>
            <p>{error}</p>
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
              <li className="breadcrumb-item active" aria-current="page">Servicios</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-12">
          <h1 className="text-center mb-3">Nuestros Servicios</h1>
          <p className="text-center text-muted">Instalaciones solares profesionales con garantía y calidad asegurada</p>
        </div>
      </div>

      {servicios.length === 0 ? (
        <div className="row">
          <div className="col-12">
            <div className="alert alert-info text-center">
              <h4><i className="icon fas fa-info"></i> No hay servicios disponibles</h4>
              Pronto tendremos nuevos servicios disponibles.
            </div>
          </div>
        </div>
      ) : (
      <div className="row">
        {servicios.map((servicio) => (
          <div className="col-md-4 mb-4" key={servicio.id}>
            <div className="card shadow h-100 border-0">

              {/* Imagen */}
              <img
                src={getServiceImage(servicio.titulo)}
                className="card-img-top"
                alt={servicio.titulo}
                style={{ height: "200px", objectFit: "cover" }}
              />

              <div className="card-body d-flex flex-column">

                {/* Título y descripción */}
                <h5 className="card-title text-success">{servicio.titulo}</h5>
                <p className="text-muted flex-grow-1">{servicio.descripcion}</p>

                {/* Información clave */}
                <div className="mb-3">
                  <div className="row text-center">
                    <div className="col-6">
                      <div className="bg-light p-2 rounded">
                        <i className="fas fa-bolt text-warning"></i>
                        <strong className="d-block">{servicio.potencia_panel}W</strong>
                        <small className="text-muted">Potencia</small>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="bg-light p-2 rounded">
                        <i className="fas fa-map-marker-alt text-info"></i>
                        <strong className="d-block">{servicio.region}</strong>
                        <small className="text-muted">Principal zona</small>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="alert alert-light border mb-2">
                  <small className="text-muted">
                    <i className="fas fa-info-circle text-primary"></i>
                    <strong> Zona principal:</strong> {servicio.region} - Mayor demanda en esta región
                  </small>
                </div>

                {/* Precio y garantía */}
                <div className="mt-auto">
                  <div className="bg-success text-white p-3 rounded mb-2 text-center">
                    <h5 className="mb-0">${servicio.precio_total}</h5>
                    <small>Precio total</small>
                  </div>
                  <p className="mb-2 text-center">
                    <small className="text-muted">
                      <i className="fas fa-shield-alt"></i> Garantía: {servicio.garantia}
                    </small>
                  </p>

                  {/* 🔵 BOTÓN DE DETALLE */}
                  <Link
                    to={`/services/${servicio.id}`}
                    className="btn btn-success w-100"
                  >
                    <i className="fas fa-eye mr-1"></i> Ver detalles completos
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