import { scope } from '@fierst/blokd';
import { AspectRatio } from '../../ui/component/aspect-ratio';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .frame {
    width: min(100%, 24rem);
    border-radius: var(--blokd-radius-md);
    overflow: hidden;
    border: 1px solid var(--blokd-border);
    background: var(--blokd-surface-muted);
  }
  .media {
    width: 100%;
    height: 100%;
    display: grid;
    place-items: center;
    background: var(--blokd-surface-accent);
    color: var(--blokd-on-surface);
    font-size: 0.9rem;
    font-weight: 600;
  }
`;

export function Demo() {
  return (
    <div class={wrap}>
      <div class="frame">
        <AspectRatio ratio={16 / 9}>
          <div class="media">16:9 Media Frame</div>
        </AspectRatio>
      </div>
    </div>
  );
}
