import { HashRouter as Router, Routes, Route } from "react-router-dom";

import NavBar from './components/Navbar';
import Hero from './components/Hero';
import Servicios from './components/Servicios';
import Soluciones from './components/Soluciones';
import CalculadoraIntegral from "./components/CalculadoraIntegral";
import Planes from './components/Planes';
import Testimonios from './components/Testimonios';
import FAQ from './components/FAQ';
import Contacto from './components/Contacto';
import Footer from './components/Footer';
import ServiceList from "./components/ServiceList";
import ServiceDetail from "./components/ServiceDetail";
import PlansList from "./components/PlansList";
import PlanDetail from "./components/PlanDetail";
import Home from './home';
import Calculadora from './Calculadora';
import Usuarios from './users';


function App() {
  return (
    <Router>

      <Routes>

        {/* HOME */}
        <Route path='/' element={<Home/>}></Route>
        <Route path='/calculadora' element={<Calculadora/>}></Route>
        <Route path='/usuarios' element={<Usuarios/>}></Route>

        {/* SOLO SERVICE LIST */}
        <Route path="/ServiceList" element={<ServiceList />} />
        <Route path="/services/:id" element={<ServiceDetail />} />
        
        {/* PLANES */}
        <Route path="/PlansList" element={<PlansList />} />
        <Route path="/plans/:id" element={<PlanDetail />} />

      </Routes>

      <Footer />
    </Router>
  );
}

export default App;



