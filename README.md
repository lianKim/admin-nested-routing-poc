# Admin Nested Routing POC

React Router의 역할 기반 어드민 라우팅을 **평탄화 없이 index 라우트 중첩 구조**로
재설계해 실제 동작을 검증한 프로젝트.

실무에서 라우트 정의에 메뉴 메타데이터(`handle`)를 함께 선언하는 단일 정의 구조를
구축했고, 등록 시점에는 중첩 정의를 평탄화해 `useRoutes`에 넘겼다. 이 POC는
평탄화 없이 **element 없는 부모 + index 라우트**로 중첩 정의를 그대로 등록하는
재설계가 성립하는지 검증한다.

- 왜 이 재설계가 필요했는지 → [설계 기록: 라우트 정의 하나로 메뉴와 권한까지 만든 이유](https://www.liankim.kr/projects/role-based-routing)
- 어떻게 구현했는지 → [블로그: React Router 라우팅 재설계기](https://www.liankim.kr/blog/role-based-routing-redesign)

구현 스캐폴딩에는 Claude Code를 활용했다. 설계 방향과 대안 검토, 검증 시나리오,
코드 리뷰는 직접 했다.

- Vite 6 · React 19 · TypeScript · react-router-dom 7
- 인증은 목(mock): 로그인에서 역할 선택 → 상태 저장 → 로그아웃

```bash
yarn
yarn dev    # http://localhost:5199
yarn test   # vitest run (27 tests)
```

---

## 핵심 설계 원칙

**모든 네비게이션 정보는 라우트 트리 하나에서 파생된다.**

| 파생 대상      | 출처                    | 파생 함수                                |
| -------------- | ----------------------- | ---------------------------------------- |
| 등록 라우트    | 역할별 중첩 정의        | `excludeDisabledRoutes` → `useAppRoutes` |
| 사이드바 메뉴  | 정의의 `handle` 노드    | `buildSidebarMenuItems`                  |
| active 표시    | 현재 pathname           | `findActiveMenuPath`                     |
| 기본 진입 경로 | 정의의 `isLanding` 노드 | `findLandingPath`                        |

```ts
export type AppRoute = RouteObject & {
  handle?: { label?: string; iconName?: IconName }; // 사이드바 메타데이터
  disabled?: boolean; // 사이드바엔 "준비 중" 표시, 라우터엔 미등록
  isLanding?: boolean; // 역할당 하나. 기본 경로가 이 노드에서 파생됨
  children?: AppRoute[];
};
```

---

## 디렉터리 구조

```
src/
├── router/
│   ├── types.ts              # AppRoute, IconName, AdminRole
│   ├── routes/               # 역할별 라우트 정의 (brand/partner/manager)
│   ├── roleRouteMap.ts       # ROLE_ROUTE_MAP + DEFAULT_PATH_BY_ROLE(파생)
│   ├── routePath.ts          # joinPath (경로 누적 공통 규칙)
│   ├── deriveLandingPath.ts  # findLandingPath (isLanding → 기본 경로)
│   ├── excludeDisabledRoutes.ts
│   ├── useAppRoutes.ts       # useRoutes 래퍼 (타입 단언 격리)
│   ├── ProtectedRoute.tsx
│   └── AppRoutes.tsx         # 로그인 전/후 라우트 트리 구성 → useRoutes
├── layout/
│   ├── buildSidebarMenu.ts   # 중첩 정의 → 메뉴 파생 / 그룹화 / active 판정
│   ├── sidebarMenu.ts        # SIDEBAR_MENU_BY_ROLE (모듈 로드 시 1회 계산)
│   └── ...
├── auth/AuthContext.tsx      # 목 인증 (localStorage)
└── pages/                    # 플레이스홀더 페이지
```

---

## 등록/리디렉트 흐름

- **로그인 전**: `/login`만 노출, 그 외 경로는 `/login`으로 리디렉트.
- **로그인 후**: `/` 아래 `ProtectedRoute → AdminLayout`에 역할 라우트를 중첩 그대로
  등록. `index`는 `DEFAULT_PATH_BY_ROLE[role]`로, 미허용/오타 경로는 `*` → 404.
- **리디렉트는 라우트 정의에 위임한다.** 로그인·로그아웃 시 명령형 `navigate`를
  호출하지 않고, role 상태 변화로 `AppRoutes`가 재계산되며 `<Navigate>`가 처리한다.
- **기본 경로는 파생값이다.** `DEFAULT_PATH_BY_ROLE`는 손으로 쓴 리터럴이 아니라
  각 역할의 `isLanding` 노드에서 계산되어, 경로 세그먼트를 리네임해도 자동으로 따라온다.

---

## 검증

개발 과정에서 브라우저로 확인한 시나리오: 역할별 로그인과 기본 경로 진입,
목록/상세의 독립 렌더링, 레이아웃 그룹의 Outlet 전환, 타 역할 경로 404,
역할 전환 시 라우트·사이드바 갱신.

단위 테스트(Vitest 27개)는 파생 로직이 순수 함수라 DOM 없이 실행되고,
`matchRoutes`로 라우팅 구조 자체까지 검증한다. 역할당 landing이 정확히
하나라는 불변식도 테스트로 검사한다.

이 POC의 범위는 라우팅 구조의 검증이다. 인증이 목(mock)이므로 실제 인증의
지속성과 서버 데이터 로딩은 다루지 않는다.
