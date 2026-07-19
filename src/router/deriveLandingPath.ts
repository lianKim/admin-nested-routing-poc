import { AppRoute } from '@/router/types';
import { joinPath } from '@/router/routePath';

/**
 * isLanding 표시된 노드의 누적 전체 경로를 찾는다.
 * @param routes 중첩 라우트 정의
 * @param parentPath 누적된 부모 전체 경로
 * @returns isLanding 노드의 절대 경로, 없으면 null
 * @description 트리를 깊이 우선으로 순회하여 첫 isLanding 노드의 경로를 파생.
 *              index 라우트는 부모 경로를 그대로 사용(사이드바 경로 계산과 동일 규칙).
 */
export const findLandingPath = (
  routes: AppRoute[],
  parentPath = ''
): string | null => {
  for (const route of routes) {
    const fullPath = route.index ? parentPath : joinPath(parentPath, route.path);

    if (route.isLanding) return fullPath;

    if (route.children) {
      const childLanding = findLandingPath(route.children, fullPath);
      if (childLanding) return childLanding;
    }
  }

  return null;
};
