import { lazy, useMemo } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/auth/AuthContext';
import { AppRoute } from '@/router/types';
import { DEFAULT_PATH_BY_ROLE, ROLE_ROUTE_MAP } from '@/router/roleRouteMap';
import { ProtectedRoute } from '@/router/ProtectedRoute';
import { excludeDisabledRoutes } from '@/router/excludeDisabledRoutes';
import { useAppRoutes } from '@/router/useAppRoutes';
import AdminLayout from '@/layout/AdminLayout';

const LoginPage = lazy(() => import('@/pages/common/LoginPage'));
const NotFoundPage = lazy(() => import('@/pages/common/NotFoundPage'));

/**
 * AppRoutes
 * - 로그인 전: /login만 노출, 나머지는 로그인으로 리디렉트
 * - 로그인 후: 역할별 중첩 라우트 정의를 평탄화 없이 그대로 useRoutes에 등록
 */
export default function AppRoutes() {
  const { role } = useAuth();

  const routes: AppRoute[] = useMemo(() => {
    if (!role) {
      return [
        { path: 'login', element: <LoginPage /> },
        { path: '*', element: <Navigate to="/login" replace /> },
      ];
    }

    return [
      // 로그인 상태에서 /login 접근 시 기본 경로로
      {
        path: 'login',
        element: <Navigate to={DEFAULT_PATH_BY_ROLE[role]} replace />,
      },
      {
        path: '/',
        element: (
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        ),
        children: [
          // 루트 진입 시 역할별 명시적 기본 경로로 리디렉트
          {
            index: true,
            element: <Navigate to={DEFAULT_PATH_BY_ROLE[role]} replace />,
          },
          // 역할별 중첩 라우트 — 평탄화 없이 그대로 전달 (disabled 노드는 미등록)
          ...excludeDisabledRoutes(ROLE_ROUTE_MAP[role]),
          // 허용되지 않은(다른 역할) 경로 및 오타 → 404
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ];
  }, [role]);

  return useAppRoutes(routes);
}
