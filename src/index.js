import React from 'react';
import ReactDOM from 'react-dom';

import 'boxicons/css/boxicons.min.css';
import 'aos/dist/aos.css';

import 'bootstrap/dist/css/bootstrap.min.css'; 
import 'bootstrap/dist/js/bootstrap';
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";

// Keep these after the vendor CSS above so the site's own styles win over Bootstrap's.
import './index.css';
import App from './App';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
