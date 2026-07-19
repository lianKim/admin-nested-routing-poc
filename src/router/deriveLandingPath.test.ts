import { describe, expect, it } from 'vitest';
import { AppRoute } from '@/router/types';
import { findLandingPath } from '@/router/deriveLandingPath';

describe('findLandingPath', () => {
  it('최상위 노드의 landing 경로를 반환한다', () => {
    const routes: AppRoute[] = [
      { path: 'products', isLanding: true, children: [{ index: true }] },
      { path: 'settings' },
    ];
    expect(findLandingPath(routes)).toBe('/products');
  });

  it('중첩 노드의 landing이면 누적 전체 경로를 반환한다', () => {
    const routes: AppRoute[] = [
      {
        path: 'products',
        children: [{ path: 'orders', isLanding: true }],
      },
    ];
    expect(findLandingPath(routes)).toBe('/products/orders');
  });

  it('index 라우트에 landing이 붙으면 부모 경로를 사용한다', () => {
    const routes: AppRoute[] = [
      { path: 'products', children: [{ index: true, isLanding: true }] },
    ];
    expect(findLandingPath(routes)).toBe('/products');
  });

  it('landing이 없으면 null을 반환한다', () => {
    const routes: AppRoute[] = [{ path: 'a' }, { path: 'b' }];
    expect(findLandingPath(routes)).toBeNull();
  });

  it('landing이 여러 개면 DFS 선행 노드가 이긴다', () => {
    const routes: AppRoute[] = [
      { path: 'first', isLanding: true },
      { path: 'second', isLanding: true },
    ];
    expect(findLandingPath(routes)).toBe('/first');
  });
});
