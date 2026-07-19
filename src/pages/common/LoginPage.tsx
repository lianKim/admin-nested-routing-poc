import { MouseEvent } from 'react';
import { useAuth } from '@/auth/AuthContext';
import { AdminRole } from '@/router/types';

const ROLES: AdminRole[] = ['brand', 'partner', 'manager'];

export default function LoginPage() {
  const { login } = useAuth();

  // role만 설정하면 AppRoutes가 재계산되며 /login → 기본 경로로 리디렉트 (라우트 정의에 위임)
  const handleClickRole = (e: MouseEvent<HTMLButtonElement>) => {
    login(e.currentTarget.value as AdminRole);
  };

  return (
    <main style={{ padding: 48, maxWidth: 420, margin: '0 auto' }}>
      <h1 style={{ fontSize: 24, marginBottom: 16 }}>로그인 (Mock)</h1>
      <p style={{ marginBottom: 24, color: '#666' }}>역할을 선택하세요</p>
      <div style={{ display: 'flex', gap: 8 }}>
        {ROLES.map((role) => (
          <button
            key={role}
            type="button"
            value={role}
            onClick={handleClickRole}
            data-testid={`login-${role}`}
            style={{
              flex: 1,
              padding: '12px 0',
              border: '1px solid #ccc',
              borderRadius: 8,
              background: '#fff',
            }}
          >
            {role}
          </button>
        ))}
      </div>
    </main>
  );
}
