import { scope } from '@fierst/blokd';
import { Carousel } from '../../ui/component/carousel';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .panel { width: min(100%, 24rem); }
  .slide-card {
    border: 1px solid var(--blokd-border);
    border-radius: var(--blokd-radius-md);
    background: var(--blokd-surface-low);
    min-height: 9rem;
    display: grid;
    place-items: center;
    font-size: 1.5rem;
    font-weight: 700;
  }
`;

export function Demo() {
  return (
    <div class={wrap}>
      <div class="panel">
        <Carousel
          label="Slides showcase"
          slides={[1, 2, 3].map((num) => ({
            id: `slide-${num}`,
            content: <div class="slide-card">{num}</div>,
          }))}
        />
      </div>
    </div>
  );
}
