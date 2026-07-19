import { Link } from 'react-router-dom';
import PagePlaceholder from '@/pages/common/PagePlaceholder';

export default function OrderListPage() {
  return (
    <div>
      <PagePlaceholder
        title="발주 내역 목록"
        subtitle="brand / products/orders (index)"
      />
      <ul style={{ padding: '0 24px' }}>
        <li>
          <Link to="/products/orders/9001" data-testid="link-order-9001">
            발주 #9001 상세로 이동
          </Link>
        </li>
      </ul>
    </div>
  );
}
