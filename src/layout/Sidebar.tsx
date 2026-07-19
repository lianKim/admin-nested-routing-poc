import { Link, useLocation } from 'react-router-dom';
import * as Icons from '@/assets/icons';
import { useAuth } from '@/auth/AuthContext';
import { SidebarMenuItem, findActiveMenuPath } from '@/layout/buildSidebarMenu';
import { SIDEBAR_MENU_BY_ROLE } from '@/layout/sidebarMenu';

const activeStyle = {
  background: '#1a1a2e',
  color: '#fff',
};

function SidebarLink({
  item,
  isActive,
}: {
  item: SidebarMenuItem;
  isActive: boolean;
}) {
  if (item.disabled) {
    return (
      <span
        data-testid={`menu-disabled-${item.label}`}
        style={{
          display: 'block',
          padding: '8px 12px',
          color: '#aaa',
          cursor: 'not-allowed',
        }}
      >
        {item.label} (준비 중)
      </span>
    );
  }

  const Icon = item.iconName ? Icons[item.iconName] : null;

  return (
    <Link
      to={item.fullPath}
      data-testid={`menu-${item.label}`}
      aria-current={isActive ? 'page' : undefined}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        padding: '8px 12px',
        borderRadius: 6,
        ...(isActive ? activeStyle : {}),
      }}
    >
      {Icon && <Icon />}
      {item.label}
    </Link>
  );
}

export default function Sidebar() {
  const { role } = useAuth();
  const { pathname } = useLocation();

  // Sidebar는 ProtectedRoute 안에서만 렌더되므로 role은 항상 존재
  if (!role) return null;

  const menu = SIDEBAR_MENU_BY_ROLE[role];
  const activePath = findActiveMenuPath(menu.items, pathname);

  return (
    <nav
      data-testid="sidebar"
      style={{
        width: 220,
        padding: 16,
        borderRight: '1px solid #e0e0e0',
        minHeight: '100vh',
      }}
    >
      {Object.entries(menu.groups).map(([baseSegment, items]) => (
        <div key={baseSegment} style={{ marginBottom: 20 }}>
          <div
            data-testid={`menu-group-${baseSegment}`}
            style={{
              fontSize: 11,
              textTransform: 'uppercase',
              color: '#999',
              marginBottom: 6,
            }}
          >
            {baseSegment}
          </div>
          {items.map((item) => (
            <SidebarLink
              key={item.fullPath}
              item={item}
              isActive={item.fullPath === activePath}
            />
          ))}
        </div>
      ))}
    </nav>
  );
}
