import { RouteObject, useRoutes } from 'react-router-dom';
import { AppRoute } from '@/router/types';

/**
 * AppRoute[]를 useRoutes에 등록하는 얇은 래퍼
 * @param routes 확장 라우트 정의 (중첩 그대로)
 * @returns useRoutes의 렌더 결과
 * @description AppRoute는 RouteObject를 확장하지만, RouteObject가 Index/NonIndex
 *              유니온이라 배열 대입 시 구조적 호환 판정이 막힌다. 확장 타입이
 *              RouteObject의 상위집합임이 보장되므로, 단언은 이 경계 한 곳에만 둔다.
 */
export const useAppRoutes = (routes: AppRoute[]) =>
  useRoutes(routes as RouteObject[]);
