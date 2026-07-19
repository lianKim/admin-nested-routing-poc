import { describe, expect, it } from 'vitest';
import { AppRoute } from '@/router/types';
import { excludeDisabledRoutes } from '@/router/excludeDisabledRoutes';

describe('excludeDisabledRoutes', () => {
  it('최상위 disabled 노드를 제거한다', () => {
    const routes: AppRoute[] = [
      { path: 'a' },
      { path: 'b', disabled: true },
    ];
    expect(excludeDisabledRoutes(routes).map((r) => r.path)).toEqual(['a']);
  });

  it('중첩된 disabled 노드도 재귀적으로 제거한다', () => {
    const routes: AppRoute[] = [
      {
        path: 'parent',
        children: [{ path: 'keep' }, { path: 'drop', disabled: true }],
      },
    ];
    const result = excludeDisabledRoutes(routes);
    expect(result[0].children?.map((r) => r.path)).toEqual(['keep']);
  });

  it('원본 배열/객체를 변형하지 않는다 (불변)', () => {
    const routes: AppRoute[] = [
      { path: 'parent', children: [{ path: 'drop', disabled: true }] },
    ];
    excludeDisabledRoutes(routes);
    expect(routes[0].children).toHaveLength(1);
  });
});
