import '../theme.css';
import { scope, type Ctx } from '@fierst/blokd';

const curScope = scope`
  :scope { display: grid; min-width: 0; grid-template-columns: minmax(0, 1fr); gap: 0.375rem; font-family: var(--blokd-font-sans); }
  .cur-label { font-size: 0.84rem; font-weight: 500; color: var(--blokd-on-surface); }
  .cur-wrap {
    display: flex;
    align-items: center;
    min-height: var(--blokd-control-md);
    padding: 0 0.75rem;
    gap: 0.45rem;
    border-radius: var(--blokd-radius-control);
    border: 1px solid var(--blokd-input-border);
    background: var(--blokd-surface);
    box-shadow: var(--blokd-shadow-xs);
    transition: border-color var(--blokd-dur-fast), box-shadow var(--blokd-dur-fast);
  }
  .cur-wrap:focus-within { border-color: var(--blokd-focus-color); box-shadow: var(--blokd-focus-ring); }
  .cur-sym { color: var(--blokd-on-surface-muted); font-weight: 500; }
  .cur-code {
    font-family: var(--blokd-font-mono);
    font-size: 0.72rem;
    color: var(--blokd-on-surface-muted);
    padding: 0.1rem 0.35rem;
    border-radius: var(--blokd-radius-xs);
    background: var(--blokd-surface-muted);
  }
  input {
    flex: 1;
    min-width: 0;
    border: none;
    outline: none;
    background: transparent;
    color: var(--blokd-on-surface);
    font-family: var(--blokd-font-mono);
    font-variant-numeric: tabular-nums;
    font-size: 1rem;
  }
  @media (min-width: 640px) { input { font-size: 0.875rem; } }
`;

const SYMBOLS: Record<string, string> = { USD: '$', EUR: '€', GBP: '£', JPY: '¥', CAD: 'CA$' };
let curSeq = 0;

export function* CurrencyInput(
  props: {
    label?: string;
    currency?: 'USD' | 'EUR' | 'GBP' | 'JPY' | 'CAD';
    value?: number;
    defaultValue?: number;
    placeholder?: string;
    onChange?: (amount: number) => void;
    class?: string;
  },
  ctx: Ctx,
) {
  const uid = `blokd-cur-${++curSeq}`;
  let lastValue = props.value;
  let lastCode = props.currency;
  const initial = props.value ?? props.defaultValue;
  let draft = initial?.toFixed(props.currency === 'JPY' ? 0 : 2) ?? '';

  for (props of ctx) {
    if (props.value !== lastValue || props.currency !== lastCode) {
      const amount = props.value ?? Number.parseFloat(draft);
      draft = Number.isFinite(amount) ? amount.toFixed(props.currency === 'JPY' ? 0 : 2) : '';
      lastValue = props.value;
      lastCode = props.currency;
    }
    const code = props.currency ?? 'USD';
    const sym = SYMBOLS[code] ?? '$';

    yield (
      <div class={[curScope, props.class].filter(Boolean).join(' ')}>
        {props.label ? (
          <label class="cur-label" for={uid}>
            {props.label}
          </label>
        ) : null}
        <div class="cur-wrap">
          <span class="cur-sym" aria-hidden="true">
            {sym}
          </span>
          <input
            id={uid}
            type="text"
            inputmode="decimal"
            placeholder={props.placeholder ?? '0.00'}
            value={draft}
            onInput={(e: Event) => {
              const raw = (e.target as HTMLInputElement).value.replace(/[^0-9.]/g, '');
              draft = raw;
              const num = Number.parseFloat(raw);
              if (Number.isFinite(num)) {
                if (props.value !== undefined) lastValue = num;
                props.onChange?.(num);
              }
            }}
            onBlur={() => {
              const num = Number.parseFloat(draft);
              if (!Number.isNaN(num)) draft = num.toFixed(code === 'JPY' ? 0 : 2);
            }}
          />
          <span class="cur-code">{code}</span>
        </div>
      </div>
    );
  }
}
