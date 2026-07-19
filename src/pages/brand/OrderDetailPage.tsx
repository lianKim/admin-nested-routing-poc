import { useParams } from 'react-router-dom';
import PagePlaceholder from '@/pages/common/PagePlaceholder';

export default function OrderDetailPage() {
  const { orderId } = useParams();
  return (
    <PagePlaceholder
      title={`발주 상세 #${orderId}`}
      subtitle="brand / products/orders/:orderId"
    />
  );
}
