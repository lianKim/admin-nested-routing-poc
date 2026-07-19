import { lazy } from 'react';
import { AppRoute } from '@/router/types';

const UserListPage = lazy(() => import('@/pages/manager/UserListPage'));
const UserDetailPage = lazy(() => import('@/pages/manager/UserDetailPage'));
const AuditLogPage = lazy(() => import('@/pages/manager/AuditLogPage'));
const BillingPage = lazy(() => import('@/pages/manager/BillingPage'));

/**
 * manager 역할 라우트
 */
export const managerRoutes: AppRoute[] = [
  {
    path: 'users',
    handle: { label: '회원 관리', iconName: 'Users' },
    isLanding: true,
    children: [
      { index: true, element: <UserListPage /> },
      { path: ':userId', element: <UserDetailPage /> },
    ],
  },
  {
    path: 'audit',
    handle: { label: '감사 로그', iconName: 'Document' },
    element: <AuditLogPage />,
  },
  // disabled: 라우트는 등록되지만 사이드바에서 비활성 표시
  {
    path: 'billing',
    handle: { label: '정산', iconName: 'Coin' },
    element: <BillingPage />,
    disabled: true,
  },
];
