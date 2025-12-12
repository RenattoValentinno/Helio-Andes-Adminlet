import React from 'react';

// Navbar para el panel de admin, con menu, busqueda y notificaciones
function NavBarPrincipal() {
    return (
  <nav className="main-header navbar navbar-expand navbar-white navbar-light">
  // Boton para mostrar/ocultar menu lateral
  <ul className="navbar-nav">
    <li className="nav-item">
      <a className="nav-link" data-widget="pushmenu" href="#" role="button"><i className="fas fa-bars" /></a>
    </li>
    <li className="nav-item d-none d-sm-inline-block">
      <a href="index3.html" className="nav-link">Home</a>
    </li>
    <li className="nav-item d-none d-sm-inline-block">
      <a href="#" className="nav-link">Contact</a>
    </li>
  </ul>
  // Parte derecha del navbar
  <ul className="navbar-nav ml-auto">
    // Caja de busqueda
    <li className="nav-item">
      <a className="nav-link" data-widget="navbar-search" href="#" role="button">
        <i className="fas fa-search" />
      </a>
      <div className="navbar-search-block">
        <form className="form-inline">
          <div className="input-group input-group-sm">
            <input className="form-control form-control-navbar" type="search" placeholder="Buscar" aria-label="Buscar" />
            <div className="input-group-append">
              <button className="btn btn-navbar" type="submit">
                <i className="fas fa-search" />
              </button>
              <button className="btn btn-navbar" type="button" data-widget="navbar-search">
                <i className="fas fa-times" />
              </button>
            </div>
          </div>
        </form>
      </div>
    </li>
    // Dropdown de mensajes
    <li className="nav-item dropdown">
      <a className="nav-link" data-toggle="dropdown" href="#">
        <i className="far fa-comments" />
        <span className="badge badge-danger navbar-badge">3</span>
      </a>
      <div className="dropdown-menu dropdown-menu-lg dropdown-menu-right">
        <a href="#" className="dropdown-item">
          // Mensaje de ejemplo
          <div className="media">
            <img src="dist/img/user1-128x128.jpg" alt="Avatar de usuario" className="img-size-50 mr-3 img-circle" />
            <div className="media-body">
              <h3 className="dropdown-item-title">
                Brad Diesel
                <span className="float-right text-sm text-danger"><i className="fas fa-star" /></span>
              </h3>
              <p className="text-sm">Llamame cuando puedas</p>
              <p className="text-sm text-muted"><i className="far fa-clock mr-1" /> Hace 4 horas</p>
            </div>
          </div>
        </a>
        <div className="dropdown-divider" />
        <a href="#" className="dropdown-item">
          // Otro mensaje
          <div className="media">
            <img src="dist/img/user8-128x128.jpg" alt="Avatar de usuario" className="img-size-50 img-circle mr-3" />
            <div className="media-body">
              <h3 className="dropdown-item-title">
                John Pierce
                <span className="float-right text-sm text-muted"><i className="fas fa-star" /></span>
              </h3>
              <p className="text-sm">Recibi tu mensaje</p>
              <p className="text-sm text-muted"><i className="far fa-clock mr-1" /> Hace 4 horas</p>
            </div>
          </div>
        </a>
        <div className="dropdown-divider" />
        <a href="#" className="dropdown-item">
          // Tercer mensaje
          <div className="media">
            <img src="dist/img/user3-128x128.jpg" alt="Avatar de usuario" className="img-size-50 img-circle mr-3" />
            <div className="media-body">
              <h3 className="dropdown-item-title">
                Nora Silvester
                <span className="float-right text-sm text-warning"><i className="fas fa-star" /></span>
              </h3>
              <p className="text-sm">El tema va aqui</p>
              <p className="text-sm text-muted"><i className="far fa-clock mr-1" /> Hace 4 horas</p>
            </div>
          </div>
        </a>
        <div className="dropdown-divider" />
        <a href="#" className="dropdown-item dropdown-footer">Ver todos los mensajes</a>
      </div>
    </li>
    // Dropdown de notificaciones
    <li className="nav-item dropdown">
      <a className="nav-link" data-toggle="dropdown" href="#">
        <i className="far fa-bell" />
        <span className="badge badge-warning navbar-badge">15</span>
      </a>
      <div className="dropdown-menu dropdown-menu-lg dropdown-menu-right">
        <span className="dropdown-item dropdown-header">15 Notificaciones</span>
        <div className="dropdown-divider" />
        <a href="#" className="dropdown-item">
          <i className="fas fa-envelope mr-2" /> 4 mensajes nuevos
          <span className="float-right text-muted text-sm">Hace 3 min</span>
        </a>
        <div className="dropdown-divider" />
        <a href="#" className="dropdown-item">
          <i className="fas fa-users mr-2" /> 8 solicitudes de amistad
          <span className="float-right text-muted text-sm">Hace 12 horas</span>
        </a>
        <div className="dropdown-divider" />
        <a href="#" className="dropdown-item">
          <i className="fas fa-file mr-2" /> 3 reportes nuevos
          <span className="float-right text-muted text-sm">Hace 2 dias</span>
        </a>
        <div className="dropdown-divider" />
        <a href="#" className="dropdown-item dropdown-footer">Ver todas las notificaciones</a>
      </div>
    </li>
    <li className="nav-item">
      <a className="nav-link" data-widget="fullscreen" href="#" role="button">
        <i className="fas fa-expand-arrows-alt" />
      </a>
    </li>
    <li className="nav-item">
      <a className="nav-link" data-widget="control-sidebar" data-slide="true" href="#" role="button">
        <i className="fas fa-th-large" />
      </a>
    </li>
  </ul>
</nav>
    );
}

export default NavBarPrincipal;