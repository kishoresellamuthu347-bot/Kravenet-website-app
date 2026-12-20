import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import {
    clearAdminSession,
    getAdminToken,
    verifyAdminSession,
} from '../services/adminService';
import { LoadingScreen } from './LoadingScreen';

interface ProtectedAdminRouteProps {
    children: ReactNode;
}

export function ProtectedAdminRoute({ children }: ProtectedAdminRouteProps) {
    const token = getAdminToken();
    const [status, setStatus] = useState<'checking' | 'authorized' | 'unauthorized'>(
        token ? 'checking' : 'unauthorized',
    );

    useEffect(() => {
        if (!token) return;

        let active = true;
        verifyAdminSession(token)
            .then(() => {
                if (active) setStatus('authorized');
            })
            .catch(() => {
                clearAdminSession();
                if (active) setStatus('unauthorized');
            });

        return () => {
            active = false;
        };
    }, [token]);

    if (!token || status === 'unauthorized') {
        return <Navigate to="/admin/login" replace />;
    }

    if (status === 'checking') {
        return <LoadingScreen />;
    }

    return <>{children}</>;
}