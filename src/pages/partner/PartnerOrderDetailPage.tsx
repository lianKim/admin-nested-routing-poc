import { useParams } from 'react-router-dom';
import PagePlaceholder from '@/pages/common/PagePlaceholder';

export default function PartnerOrderDetailPage() {
  const { orderId } = useParams();
  return (
    <PagePlaceholder
      title={`주문 상세 #${orderId}`}
      subtitle="partner / orders/:orderId"
    />
  );
}
