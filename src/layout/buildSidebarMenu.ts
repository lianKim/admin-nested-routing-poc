import { AppRoute, IconName } from '@/router/types';
import { joinPath } from '@/router/routePath';

export interface SidebarMenuItem {
  label: string;
  iconName?: IconName;
  fullPath: string;
  disabled?: boolean;
}

/**
 * 중첩 라우트 정의를 평탄화 없이 그대로 순회하며 사이드바 메뉴 항목을 파생
 * @param routes 중첩 라우트 정의
 * @param parentPath 누적된 부모 전체 경로
 * @returns handle이 있는 노드들의 누적 전체 경로가 계산된 메뉴 항목 배열
 * @description index 라우트는 부모 경로를 그대로 사용. 화면(element) 유무와
 *              무관하게 handle이 선언된 노드가 메뉴가 된다.
 */
export const buildSidebarMenuItems = (
  routes: AppRoute[],
  parentPath = ''
): SidebarMenuItem[] => {
  const items: SidebarMenuItem[] = [];

  routes.forEach((route) => {
    const fullPath = route.index ? parentPath : joinPath(parentPath, route.path);

    if (route.handle?.label) {
      items.push({
        label: route.handle.label,
        iconName: route.handle.iconName,
        fullPath,
        disabled: route.disabled,
      });
    }

    if (route.children) {
      items.push(...buildSidebarMenuItems(route.children, fullPath));
    }
  });

  return items;
};

/**
 * 메뉴 항목을 첫 경로 세그먼트 기준으로 그룹화
 * @param items 사이드바 메뉴 항목 배열
 * @returns { products: [...], settings: [...] } 형태의 그룹
 */
export const groupMenuItemsByBasePath = (items: SidebarMenuItem[]) => {
  const groups: Record<string, SidebarMenuItem[]> = {};

  items.forEach((item) => {
    const baseSegment = item.fullPath.split('/')[1] || '';
    if (!groups[baseSegment]) {
      groups[baseSegment] = [];
    }
    groups[baseSegment].push(item);
  });

  return groups;
};

const isPathPrefix = (menuPath: string, pathname: string) =>
  pathname === menuPath || pathname.startsWith(`${menuPath}/`);

/**
 * 현재 pathname에 대해 active로 켤 메뉴 경로 하나를 결정
 * @param items 사이드바 메뉴 항목 배열
 * @param pathname 현재 위치 (useLocation().pathname)
 * @returns active로 켤 메뉴의 fullPath, 없으면 null
 * @description 현재 경로의 세그먼트 prefix인 메뉴들 중 가장 깊은(긴) 것이 승자.
 *              예) /products/orders/9001 → '/products'보다 '/products/orders'가 이김.
 */
export const findActiveMenuPath = (
  items: SidebarMenuItem[],
  pathname: string
): string | null => {
  return items
    .filter((item) => !item.disabled && isPathPrefix(item.fullPath, pathname))
    .reduce<string | null>(
      (deepest, item) =>
        !deepest || item.fullPath.length > deepest.length
          ? item.fullPath
          : deepest,
      null
    );
};
