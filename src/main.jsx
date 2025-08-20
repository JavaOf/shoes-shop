import { createRoot } from 'react-dom/client';
import {BrowserRouter as Router } from 'react-router-dom';
import App from './app/routes/App.jsx';
import './app/sass/index.sass';

createRoot(document.getElementById('root')).render(
    <Router>
        <App />
    </Router>
)
