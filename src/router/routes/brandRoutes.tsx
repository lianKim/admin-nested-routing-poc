import { lazy } from 'react';
import { Navigate } from 'react-router-dom';
import { AppRoute } from '@/router/types';
import SettingsLayout from '@/layout/SettingsLayout';

const ProductListPage = lazy(() => import('@/pages/brand/ProductListPage'));
const ProductDetailPage = lazy(() => import('@/pages/brand/ProductDetailPage'));
const OrderListPage = lazy(() => import('@/pages/brand/OrderListPage'));
const OrderDetailPage = lazy(() => import('@/pages/brand/OrderDetailPage'));
const SettingsProfilePage = lazy(
  () => import('@/pages/brand/SettingsProfilePage')
);
const SettingsSecurityPage = lazy(
  () => import('@/pages/brand/SettingsSecurityPage')
);

/**
 * brand 역할 라우트 (중첩 정의 그대로 등록 — 평탄화 없음)
 * - products: element 없는 부모 + index(목록) / :productId(상세) 독립 화면 그룹
 * - products/orders: 한 단계 더 깊은 element 없는 그룹
 * - settings: Outlet을 가진 레이아웃 그룹 (자식이 레이아웃 안에서 전환)
 */
export const brandRoutes: AppRoute[] = [
  {
    path: 'products',
    handle: { label: '상품 관리', iconName: 'Box' },
    isLanding: true,
    children: [
      { index: true, element: <ProductListPage /> },
      { path: ':productId', element: <ProductDetailPage /> },
      {
        path: 'orders',
        handle: { label: '발주 내역', iconName: 'Receipt' },
        children: [
          { index: true, element: <OrderListPage /> },
          { path: ':orderId', element: <OrderDetailPage /> },
        ],
      },
    ],
  },
  {
    path: 'settings',
    element: <SettingsLayout />,
    children: [
      { index: true, element: <Navigate to="profile" replace /> },
      {
        path: 'profile',
        handle: { label: '프로필 설정', iconName: 'User' },
        element: <SettingsProfilePage />,
      },
      {
        path: 'security',
        handle: { label: '보안 설정', iconName: 'Lock' },
        element: <SettingsSecurityPage />,
      },
    ],
  },
];
