import { AppRoute } from '@/router/types';

/**
 * disabled 표시된 라우트를 재귀적으로 제외
 * @param routes 중첩 라우트 정의
 * @returns disabled 노드가 (그 하위 포함) 제거된 새 라우트 배열
 * @description 사이드바는 disabled 항목을 "준비 중"으로 노출하지만, 라우터에는
 *              등록하지 않아 직접 URL 진입 시 404로 처리한다. (숨김 정책 일원화)
 */
export const excludeDisabledRoutes = (routes: AppRoute[]): AppRoute[] =>
  routes
    .filter((route) => !route.disabled)
    .map((route) =>
      route.children
        ? { ...route, children: excludeDisabledRoutes(route.children) }
        : route
    );
