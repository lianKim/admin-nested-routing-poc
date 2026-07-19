import { lazy } from 'react';
import { AppRoute } from '@/router/types';

const PartnerOrderListPage = lazy(
  () => import('@/pages/partner/PartnerOrderListPage')
);
const PartnerOrderDetailPage = lazy(
  () => import('@/pages/partner/PartnerOrderDetailPage')
);
const ShipmentsPage = lazy(() => import('@/pages/partner/ShipmentsPage'));

/**
 * partner 역할 라우트
 */
export const partnerRoutes: AppRoute[] = [
  {
    path: 'orders',
    handle: { label: '주문 관리', iconName: 'Receipt' },
    isLanding: true,
    children: [
      { index: true, element: <PartnerOrderListPage /> },
      { path: ':orderId', element: <PartnerOrderDetailPage /> },
    ],
  },
  {
    path: 'shipments',
    handle: { label: '배송 관리', iconName: 'Truck' },
    element: <ShipmentsPage />,
  },
];
