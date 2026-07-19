interface PagePlaceholderProps {
  title: string;
  subtitle?: string;
}

/**
 * 검증용 플레이스홀더 페이지
 * @description 제목 텍스트만 렌더링. data-testid로 화면 식별.
 */
export default function PagePlaceholder({
  title,
  subtitle,
}: PagePlaceholderProps) {
  return (
    <section data-testid="page" style={{ padding: 24 }}>
      <h1 data-testid="page-title" style={{ fontSize: 22 }}>
        {title}
      </h1>
      {subtitle && (
        <p data-testid="page-subtitle" style={{ marginTop: 8, color: '#666' }}>
          {subtitle}
        </p>
      )}
    </section>
  );
}
