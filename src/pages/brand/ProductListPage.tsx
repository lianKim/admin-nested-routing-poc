import { Link } from 'react-router-dom';
import PagePlaceholder from '@/pages/common/PagePlaceholder';

export default function ProductListPage() {
  return (
    <div>
      <PagePlaceholder title="상품 목록" subtitle="brand / products (index)" />
      <ul style={{ padding: '0 24px' }}>
        <li>
          <Link to="/products/101" data-testid="link-product-101">
            상품 #101 상세로 이동
          </Link>
        </li>
      </ul>
    </div>
  );
}
