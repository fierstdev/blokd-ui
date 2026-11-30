import '../theme.css';
import { Sparkles } from '@lucide/icons';
import { scope } from '@fierst/blokd';
import { Icon } from './icon';

const sugScope = scope`
  :scope {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    font-family: var(--blokd-font-sans);
  }
  .sug-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.4rem 0.75rem;
    border-radius: 9999px;
    border: 1px solid var(--blokd-border);
    background: var(--blokd-surface);
    color: var(--blokd-on-surface);
    box-shadow: var(--blokd-shadow-xs);
    font: inherit;
    font-size: 0.8125rem;
    font-weight: 500;
    cursor: pointer;
    touch-action: manipulation;
    transition: border-color var(--blokd-dur-fast), background-color var(--blokd-dur-fast), transform var(--blokd-dur-fast);
  }
  .sug-btn:hover { background: var(--blokd-surface-muted); border-color: var(--blokd-border-strong); }
  .sug-btn:active { transform: scale(0.98); }
  .sug-ic { color: var(--blokd-primary); display: inline-flex; }
`;

export function SuggestionChips({
  prompts,
  onSelect,
  class: extraClass,
}: {
  prompts: readonly string[];
  onSelect: (prompt: string) => void;
  class?: string;
}) {
  return (
    <div
      class={[sugScope, extraClass].filter(Boolean).join(' ')}
      role="group"
      aria-label="Suggested prompts"
    >
      {prompts.map((p) => (
        <button key={p} type="button" class="sug-btn" onClick={() => onSelect(p)}>
          <span class="sug-ic" aria-hidden="true">
            <Icon icon={Sparkles} size={13} />
          </span>
          <span>{p}</span>
        </button>
      ))}
    </div>
  );
}
