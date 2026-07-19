import { SVGProps } from 'react';

/**
 * POC 플레이스홀더 아이콘 배럴
 * @description 실제 프로젝트에서는 개별 SVG를 SVGR(`*.svg?react`)로 불러와
 *              이 배럴에 재노출하고, IconName = keyof typeof Icons로 이름을 파생한다.
 *              여기서는 SVG 자산 없이 같은 배럴 구조(이름 → 컴포넌트)만 재현한다.
 */
const makeIcon = (glyph: string) =>
  function Icon(props: SVGProps<SVGSVGElement>) {
    return (
      <svg width={12} height={12} viewBox="0 0 12 12" aria-hidden {...props}>
        <text x={6} y={10} textAnchor="middle" fontSize={10}>
          {glyph}
        </text>
      </svg>
    );
  };

export const Box = makeIcon('▧');
export const Receipt = makeIcon('▤');
export const User = makeIcon('☺');
export const Lock = makeIcon('⚿');
export const Truck = makeIcon('▦');
export const Users = makeIcon('☻');
export const Document = makeIcon('▥');
export const Coin = makeIcon('◉');
