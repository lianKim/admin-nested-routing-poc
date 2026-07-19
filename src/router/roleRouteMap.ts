import { AdminRole, AppRoute } from '@/router/types';
import { brandRoutes } from '@/router/routes/brandRoutes';
import { partnerRoutes } from '@/router/routes/partnerRoutes';
import { managerRoutes } from '@/router/routes/managerRoutes';
import { findLandingPath } from '@/router/deriveLandingPath';

export const ROLE_ROUTE_MAP: Record<AdminRole, AppRoute[]> = {
  brand: brandRoutes,
  partner: partnerRoutes,
  manager: managerRoutes,
};

/**
 * 로그인 후 기본 진입 경로
 * @description 손으로 쓴 리터럴이 아니라, 각 역할 라우트에서 isLanding 노드의
 *              전체 경로를 파생한다. 경로 세그먼트를 리네임해도 자동으로 따라오며
 *              라우트 정의와 어긋날 수 없다. (경로는 라우트 트리가 단일 출처)
 */
export const DEFAULT_PATH_BY_ROLE = Object.fromEntries(
  (Object.entries(ROLE_ROUTE_MAP) as [AdminRole, AppRoute[]][]).map(
    ([role, routes]) => [role, findLandingPath(routes) ?? '/']
  )
) as Record<AdminRole, string>;
