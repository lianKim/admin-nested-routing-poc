import { useParams } from 'react-router-dom';
import PagePlaceholder from '@/pages/common/PagePlaceholder';

export default function ProductDetailPage() {
  const { productId } = useParams();
  return (
    <PagePlaceholder
      title={`상품 상세 #${productId}`}
      subtitle="brand / products/:productId"
    />
  );
}
