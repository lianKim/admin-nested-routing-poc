import { Outlet, NavLink } from 'react-router-dom';

/**
 * 중첩 레이아웃 검증용 그룹 레이아웃
 * @description 부모 라우트에 element로 등록되어, 자식 화면이 Outlet으로 전환된다.
 */
export default function SettingsLayout() {
  return (
    <div data-testid="settings-layout" style={{ padding: 24 }}>
      <h2 style={{ fontSize: 18, marginBottom: 12 }}>설정 (공통 레이아웃)</h2>
      <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <NavLink
          to="profile"
          data-testid="tab-profile"
          style={({ isActive }) => ({
            fontWeight: isActive ? 700 : 400,
            textDecoration: isActive ? 'underline' : 'none',
          })}
        >
          프로필
        </NavLink>
        <NavLink
          to="security"
          data-testid="tab-security"
          style={({ isActive }) => ({
            fontWeight: isActive ? 700 : 400,
            textDecoration: isActive ? 'underline' : 'none',
          })}
        >
          보안
        </NavLink>
      </div>
      <div style={{ border: '1px dashed #bbb', borderRadius: 8 }}>
        <Outlet />
      </div>
    </div>
  );
}
