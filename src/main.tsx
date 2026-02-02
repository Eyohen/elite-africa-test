import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import './index.css';
import AppRoutes from './routes';
import AppProvider from './providers';
import 'coinley-test/dist/style.css';
import { Toaster } from 'sonner';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <Toaster position='top-center' richColors closeButton />
            <AppProvider>
                <AppRoutes />
            </AppProvider>
        </BrowserRouter>
    </StrictMode>
);
