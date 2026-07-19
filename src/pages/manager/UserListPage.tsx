import { Link } from 'react-router-dom';
import PagePlaceholder from '@/pages/common/PagePlaceholder';

export default function UserListPage() {
  return (
    <div>
      <PagePlaceholder title="회원 목록" subtitle="manager / users (index)" />
      <ul style={{ padding: '0 24px' }}>
        <li>
          <Link to="/users/7" data-testid="link-user-7">
            회원 #7 상세로 이동
          </Link>
        </li>
      </ul>
    </div>
  );
}
