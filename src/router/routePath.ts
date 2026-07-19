/**
 * 부모 전체 경로에 자식 세그먼트를 이어붙여 절대 경로를 만든다.
 * @param parentPath 누적된 부모 전체 경로 ('' 또는 '/products' 등)
 * @param path 자식 라우트 세그먼트 (index 라우트면 undefined)
 * @returns 누적 절대 경로
 * @description 사이드바 메뉴 경로와 landing 경로 파생이 동일한 규칙을 공유한다.
 */
export const joinPath = (parentPath: string, path?: string) => {
  if (!path) return parentPath;
  return parentPath ? `${parentPath}/${path}` : `/${path}`;
};
