import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import QueryProvider from './providers/QueryProvider';
import AppRoutes from './routes';
import './index.css';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <QueryProvider>
                <AppRoutes />
            </QueryProvider>
        </BrowserRouter>
    </StrictMode>
);
