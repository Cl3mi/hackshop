import App from './App';
import { BrowserRouter } from "react-router-dom";
import { createRoot } from 'react-dom/client';
import './index.scss';
import { AuthProvider } from './components/Header/User/AuthContext';

const root = createRoot(document.getElementById("root"));


root.render(
  // <React.StrictMode>
   <BrowserRouter>
     <AuthProvider>
    <App />
    </AuthProvider>
  </BrowserRouter>
  // </React.StrictMode>
);
