import { createRoot } from 'react-dom/client'
import './index.css'
import App from "./App.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from "react-hot-toast";

import { Provider } from "react-redux";
import { Store } from './Store/Store.js';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Provider store={Store}>
      <Toaster
        position="top-center"
        containerStyle={{ top: 70 }}
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: { fontWeight: 650 }
        }}
      />
      <App />
    </Provider>
  </BrowserRouter>
);