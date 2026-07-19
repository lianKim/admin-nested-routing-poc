import { useParams } from 'react-router-dom';
import PagePlaceholder from '@/pages/common/PagePlaceholder';

export default function UserDetailPage() {
  const { userId } = useParams();
  return (
    <PagePlaceholder
      title={`회원 상세 #${userId}`}
      subtitle="manager / users/:userId"
    />
  );
}
