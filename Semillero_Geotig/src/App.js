import React from 'react';
import './App.css';
import logo from './LOGO_GEOTIG.png';
import fondoImagen from './IMAGEN-sig.jpg';

function App() {
  return (
    <div className="App">
      <header className="App-header" style={{backgroundImage: `url(${fondoImagen})`}}>
        <div className="hero-content">
          <div className="title-with-logo">
            <img src={logo} className="App-logo-center" alt="GEOTIG Logo" />
            <h1>Semillero GEOTIG</h1>
          </div>
          <p>
            Bienvenido al semillero de investigación Geoestudios territoriales y TIG (GEOTIG)
          </p>
          <p>
            Explora, aprende y construye conocimiento geográfico.
          </p>
          <div className="cta-buttons">
            <button className="cta-button primary">
              Quiero explorar
            </button>
            <button className="cta-button secondary">
              Quiero colaborar
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}

export default App;