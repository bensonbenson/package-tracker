import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { Switch, Route, BrowserRouter } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './components/AuthContext';

const rootElement = document.getElementById('root');
const root = createRoot(rootElement);

root.render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Switch>
          <ProtectedRoute>
            <Route path="/" component={ProtectedRoute} />
          </ProtectedRoute>
        </Switch>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
);
