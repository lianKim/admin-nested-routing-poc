import { ReactNode } from 'react';
import { RouteObject } from 'react-router-dom';
import * as Icons from '@/assets/icons';

export type AdminRole = 'brand' | 'partner' | 'manager';

/**
 * 사이드바에서 사용 가능한 아이콘 이름
 * @description 아이콘 배럴의 실제 export 이름에서 파생한다. 아이콘을 추가/제거하면
 *              자동으로 반영되고, 존재하지 않는 이름은 컴파일 타임에 잡힌다.
 */
export type IconName = keyof typeof Icons;

export interface RouteHandle {
  label?: string;
  iconName?: IconName;
}

/**
 * RouteObject 확장 타입
 * - handle: 사이드바 메뉴 메타데이터 (label, iconName)
 * - disabled: 메뉴 비활성 표시 (라우트는 등록되되 사이드바에서 비활성)
 * - children: 재귀적으로 같은 확장 타입을 유지
 */
export type AppRoute = RouteObject & {
  path?: string;
  handle?: RouteHandle;
  element?: ReactNode;
  disabled?: boolean;
  /** 로그인 후 이 역할의 기본 진입 화면 (역할당 하나). 기본 경로는 이 노드에서 파생된다. */
  isLanding?: boolean;
  children?: AppRoute[];
};
