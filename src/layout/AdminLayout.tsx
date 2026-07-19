import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '@/auth/AuthContext';
import Sidebar from '@/layout/Sidebar';

export default function AdminLayout() {
  const { role, logout } = useAuth();

  // logout으로 role=null이 되면 현재 경로가 * 매칭 → /login으로 리디렉트 (라우트 정의에 위임)
  const handleClickLogout = () => {
    logout();
  };

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar />
      <div style={{ flex: 1 }}>
        <header
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px 24px',
            borderBottom: '1px solid #e0e0e0',
          }}
        >
          <span data-testid="current-role">역할: {role}</span>
          <button
            type="button"
            onClick={handleClickLogout}
            data-testid="logout"
            style={{
              padding: '6px 16px',
              border: '1px solid #ccc',
              borderRadius: 6,
              background: '#fff',
            }}
          >
            로그아웃
          </button>
        </header>
        <main>
          <Suspense fallback={<p style={{ padding: 24 }}>로딩 중…</p>}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
