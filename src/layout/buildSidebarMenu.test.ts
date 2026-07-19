import { describe, expect, it } from 'vitest';
import { AppRoute } from '@/router/types';
import {
  SidebarMenuItem,
  buildSidebarMenuItems,
  findActiveMenuPath,
  groupMenuItemsByBasePath,
} from '@/layout/buildSidebarMenu';

describe('buildSidebarMenuItems', () => {
  it('handle가 있는 노드만 메뉴가 되고 전체 경로가 누적된다', () => {
    const routes: AppRoute[] = [
      {
        path: 'products',
        handle: { label: '상품' },
        children: [
          { index: true }, // handle 없음 → 메뉴 아님
          { path: ':id' }, // handle 없음 → 메뉴 아님
          { path: 'orders', handle: { label: '발주' } },
        ],
      },
      { path: 'hidden' }, // handle 없음 → 메뉴 아님
    ];
    expect(buildSidebarMenuItems(routes)).toEqual([
      { label: '상품', iconName: undefined, fullPath: '/products', disabled: undefined },
      { label: '발주', iconName: undefined, fullPath: '/products/orders', disabled: undefined },
    ]);
  });

  it('index 라우트에 handle이 있으면 부모 경로를 사용한다', () => {
    const routes: AppRoute[] = [
      {
        path: 'settings',
        children: [{ index: true, handle: { label: '설정 홈' } }],
      },
    ];
    expect(buildSidebarMenuItems(routes)[0].fullPath).toBe('/settings');
  });
});

describe('groupMenuItemsByBasePath', () => {
  it('첫 세그먼트 기준으로 그룹화한다', () => {
    const items: SidebarMenuItem[] = [
      { label: '상품', fullPath: '/products' },
      { label: '발주', fullPath: '/products/orders' },
      { label: '설정', fullPath: '/settings/profile' },
    ];
    const groups = groupMenuItemsByBasePath(items);
    expect(Object.keys(groups)).toEqual(['products', 'settings']);
    expect(groups.products.map((i) => i.label)).toEqual(['상품', '발주']);
  });
});

describe('findActiveMenuPath', () => {
  const items: SidebarMenuItem[] = [
    { label: '상품', fullPath: '/products' },
    { label: '발주', fullPath: '/products/orders' },
    { label: '정산', fullPath: '/billing', disabled: true },
  ];

  it('정확히 일치하는 경로를 켠다', () => {
    expect(findActiveMenuPath(items, '/products')).toBe('/products');
  });

  it('상세 경로에서는 prefix인 부모 메뉴를 켠다', () => {
    expect(findActiveMenuPath(items, '/products/101')).toBe('/products');
  });

  it('더 깊은 prefix가 있으면 가장 깊은 것이 이긴다', () => {
    expect(findActiveMenuPath(items, '/products/orders/9001')).toBe(
      '/products/orders'
    );
  });

  it('부분 세그먼트는 prefix로 오인하지 않는다', () => {
    // '/productsX'는 '/products'의 prefix가 아님
    expect(findActiveMenuPath(items, '/productsX')).toBeNull();
  });

  it('disabled 항목은 active 후보에서 제외한다', () => {
    expect(findActiveMenuPath(items, '/billing')).toBeNull();
  });

  it('일치하는 메뉴가 없으면 null을 반환한다', () => {
    expect(findActiveMenuPath(items, '/unknown')).toBeNull();
  });
});
