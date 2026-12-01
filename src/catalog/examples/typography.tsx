import { scope } from '@fierst/blokd';
import {
  TypographyBlockquote,
  TypographyH2,
  TypographyInlineCode,
  TypographyLead,
  TypographyList,
  TypographyMuted,
  TypographyP,
} from '../../ui/component/typography';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .doc { width: min(100%, 34rem); display: grid; gap: 0.75rem; }
`;

export function Demo() {
  return (
    <div class={wrap}>
      <div class="doc">
        <TypographyH2>Generator-first design systems</TypographyH2>
        <TypographyLead>
          Accessible primitives composed with explicit CSS tokens and native HTML.
        </TypographyLead>
        <TypographyP>
          Import components directly into your codebase using{' '}
          <TypographyInlineCode>blokd-ui add</TypographyInlineCode> and adapt every style token.
        </TypographyP>
        <TypographyBlockquote>
          “Simplicity is about subtracting the obvious and adding the meaningful.”
        </TypographyBlockquote>
        <TypographyList>
          <li>Zero runtime styling overhead</li>
          <li>Deterministic server rendering</li>
          <li>Keyboard and screen-reader parity</li>
        </TypographyList>
        <TypographyMuted>Updated for Blokd UI v1.1.0</TypographyMuted>
      </div>
    </div>
  );
}
