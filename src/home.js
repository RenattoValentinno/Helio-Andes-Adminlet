import React from 'react';
import NavBarPrincipal from './components/nabvar2';
import Sidemenu from './components/sidemenu';
import Kpis from './components/kpis';

function HomePrincipal() {
    return (
        <div className="wrapper">
            <NavBarPrincipal/>
            <Sidemenu/>

            <div className="content-wrapper">
                <div className="content-header">
                    <div className="container-fluid">
                        <div className="row mb-2">
                            <div className="col-sm-6">
                                <h1 className="m-0">Dashboard</h1>
                            </div>
                            <div className="col-sm-6">
                                <ol className="breadcrumb float-sm-right">
                                    <li className="breadcrumb-item"><a href="/">Home</a></li>
                                    <li className="breadcrumb-item active">Dashboard</li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>

                <section className="content">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="col-12">
                                <div className="card">
                                    <div className="card-header">
                                        <h3 className="card-title">Panel de Control - HelioAndes</h3>
                                        <div className="card-tools">
                                            <button type="button" className="btn btn-tool" data-card-widget="collapse">
                                                <i className="fas fa-minus"></i>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="card-body">
                                        <p className="text-muted">Bienvenido al sistema administrativo de HelioAndes. Aquí podrás gestionar servicios, planes y usuarios.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Kpis/>
                    </div>
                </section>
            </div>
        </div>
    );
}

export default HomePrincipal;