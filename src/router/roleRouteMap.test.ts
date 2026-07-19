import { describe, expect, it } from 'vitest';
import { RouteObject, matchRoutes } from 'react-router-dom';
import { AdminRole, AppRoute } from '@/router/types';
import { DEFAULT_PATH_BY_ROLE, ROLE_ROUTE_MAP } from '@/router/roleRouteMap';
import { excludeDisabledRoutes } from '@/router/excludeDisabledRoutes';

const ROLES: AdminRole[] = ['brand', 'partner', 'manager'];

const countLanding = (routes: AppRoute[]): number =>
  routes.reduce(
    (sum, route) =>
      sum + (route.isLanding ? 1 : 0) + countLanding(route.children ?? []),
    0
  );

/** 실제 등록되는 형태(disabled 제외)로 매칭 */
const matchInRole = (role: AdminRole, pathname: string) =>
  matchRoutes(
    excludeDisabledRoutes(ROLE_ROUTE_MAP[role]) as RouteObject[],
    pathname
  );

describe('역할별 라우트 불변식', () => {
  it.each(ROLES)('%s: isLanding 노드는 정확히 하나다', (role) => {
    expect(countLanding(ROLE_ROUTE_MAP[role])).toBe(1);
  });

  it.each(ROLES)(
    '%s: 파생된 기본 경로가 실제 라우트로 해석된다',
    (role) => {
      expect(matchInRole(role, DEFAULT_PATH_BY_ROLE[role])).not.toBeNull();
    }
  );
});

describe('DEFAULT_PATH_BY_ROLE 파생값', () => {
  it('각 역할의 landing 노드 경로와 일치한다', () => {
    expect(DEFAULT_PATH_BY_ROLE).toEqual({
      brand: '/products',
      partner: '/orders',
      manager: '/users',
    });
  });
});

describe('중첩/독립 라우트 해석 (matchRoutes)', () => {
  it('brand: 그룹 index와 상세가 서로 다른 leaf로 매칭된다', () => {
    const listMatch = matchInRole('brand', '/products/orders');
    const detailMatch = matchInRole('brand', '/products/orders/9001');

    // index leaf는 path가 없고, 상세 leaf는 :orderId 파라미터를 가진다
    expect(listMatch?.at(-1)?.route.path).toBeUndefined();
    expect(detailMatch?.at(-1)?.params.orderId).toBe('9001');
  });
});

describe('disabled 라우트 제외', () => {
  it('manager /billing은 미등록이라 매칭되지 않는다', () => {
    expect(matchInRole('manager', '/billing')).toBeNull();
  });

  it('manager /audit은 정상 매칭된다', () => {
    expect(matchInRole('manager', '/audit')).not.toBeNull();
  });
});
