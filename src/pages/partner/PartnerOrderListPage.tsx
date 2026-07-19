import { Link } from 'react-router-dom';
import PagePlaceholder from '@/pages/common/PagePlaceholder';

export default function PartnerOrderListPage() {
  return (
    <div>
      <PagePlaceholder title="주문 목록" subtitle="partner / orders (index)" />
      <ul style={{ padding: '0 24px' }}>
        <li>
          <Link to="/orders/501" data-testid="link-partner-order-501">
            주문 #501 상세로 이동
          </Link>
        </li>
      </ul>
    </div>
  );
}
