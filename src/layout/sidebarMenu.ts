import { AdminRole, AppRoute } from '@/router/types';
import { ROLE_ROUTE_MAP } from '@/router/roleRouteMap';
import {
  SidebarMenuItem,
  buildSidebarMenuItems,
  groupMenuItemsByBasePath,
} from '@/layout/buildSidebarMenu';

interface RoleMenu {
  /** 평탄한 메뉴 항목 목록 (active 경로 판정용) */
  items: SidebarMenuItem[];
  /** 첫 세그먼트 기준으로 묶인 그룹 (렌더용) */
  groups: Record<string, SidebarMenuItem[]>;
}

/**
 * 역할별 사이드바 메뉴를 모듈 로드 시점에 한 번만 파생
 * @description 메뉴 구조는 role에만 의존하는 정적 데이터이므로 컴포넌트 렌더마다
 *              재계산할 필요가 없다. active 판정(pathname 의존)만 런타임에 처리한다.
 */
export const SIDEBAR_MENU_BY_ROLE = Object.fromEntries(
  (Object.entries(ROLE_ROUTE_MAP) as [AdminRole, AppRoute[]][]).map(
    ([role, routes]) => {
      const items = buildSidebarMenuItems(routes);
      return [role, { items, groups: groupMenuItemsByBasePath(items) }];
    }
  )
) as Record<AdminRole, RoleMenu>;
