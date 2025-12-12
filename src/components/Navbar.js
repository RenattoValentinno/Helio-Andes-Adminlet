import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-3">
      <div className="container">
        <a className="navbar-brand fw-bold text-primary" href="/">
          <img
            src="/HA.png"
            alt="HelioAndes"
            width="100"
            className="me-2"
          />
          HelioAndes
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav align-items-center">
            <li className="nav-item mx-2">
              <Link className="nav-link" to="/">Inicio</Link>
            </li>
            <li className="nav-item mx-2">
              <button className="nav-link btn btn-link" onClick={() => {}}>Servicios</button>
            </li>
            <li className="nav-item mx-2">
              <button className="nav-link btn btn-link" onClick={() => {}}>Soluciones</button>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link" to="/calculadora">DEMO</Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link" to="/PlansList">Planes</Link>
            </li>
            <li className="nav-item mx-2">
              <button className="nav-link btn btn-link" onClick={() => {}}>Testimonios</button>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link" to="/ServiceList">Lista Servicios</Link>
            </li>
            <li className="nav-item mx-2">
              <button className="nav-link btn btn-link" onClick={() => {}}>FAQ</button>
            </li>
            <li className="nav-item mx-2">
              <button className="btn btn-success rounded-pill px-3" onClick={() => {}}>
                Contacto
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;