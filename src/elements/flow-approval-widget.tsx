import { defineElement, signal, type Ctx } from '@fierst/blokd';
import { Check, ShieldAlert, X } from '@lucide/icons';
import { Icon } from '../ui/component/icon';
import { getTabbableElements } from '../ui/primitive/focus-scope';
import themeStyles from '../ui/theme.css?inline';

const widgetCss = `
  :host {
    display: block;
    color-scheme: light dark;
    font-family: var(--blokd-font-sans, system-ui, sans-serif);
  }
  .card {
    display: grid;
    gap: 0.85rem;
    padding: 1.1rem 1.25rem;
    border-radius: var(--radius, 8px);
    border: 1px solid var(--border, var(--blokd-border));
    background: var(--card, var(--blokd-surface));
    color: var(--card-foreground, var(--blokd-on-surface));
    box-shadow: var(--blokd-shadow-sm);
  }
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
  }
  .title-wrap {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 600;
    font-size: 0.95rem;
  }
  .run-badge {
    font-family: var(--blokd-font-mono, monospace);
    font-size: 0.75rem;
    padding: 0.15rem 0.45rem;
    border-radius: 9999px;
    background: var(--muted, var(--blokd-surface-muted));
    color: var(--muted-foreground, var(--blokd-on-surface-muted));
  }
  .note-label {
    display: grid;
    gap: 0.35rem;
    font-size: 0.82rem;
    font-weight: 500;
  }
  .note-input {
    width: 100%;
    box-sizing: border-box;
    padding: 0.45rem 0.65rem;
    border-radius: var(--blokd-radius-sm, 6px);
    border: 1px solid var(--input, var(--blokd-input-border));
    background: var(--background, var(--blokd-bg));
    color: var(--foreground, var(--blokd-on-surface));
    font: inherit;
  }
  .actions {
    display: flex;
    justify-content: flex-end;
    gap: 0.5rem;
  }
  button {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    height: 2rem;
    padding: 0 0.8rem;
    border-radius: var(--blokd-radius-sm, 6px);
    border: 1px solid var(--border, var(--blokd-border));
    font: inherit;
    font-size: 0.84rem;
    font-weight: 500;
    cursor: pointer;
  }
  .btn-approve {
    background: var(--primary, var(--blokd-primary));
    color: var(--primary-foreground, var(--blokd-on-primary));
    border-color: transparent;
  }
  .btn-reject {
    background: var(--destructive, var(--blokd-danger));
    color: var(--destructive-foreground, var(--blokd-on-danger));
    border-color: transparent;
  }
  .resolved {
    font-size: 0.85rem;
    color: var(--muted-foreground, var(--blokd-on-surface-muted));
  }
`;

const sheet = new CSSStyleSheet();
sheet.replaceSync(themeStyles + '\n' + widgetCss);

interface FlowWidgetProps {
  title?: string;
  runId?: string;
  'run-id'?: string;
}

function* FlowApprovalWidget(props: FlowWidgetProps, ctx: Ctx<FlowWidgetProps>) {
  const note = signal('');
  const decision = signal<'approved' | 'rejected' | null>(null);
  let cardEl: HTMLElement | null = null;

  const resolveRunId = (p: FlowWidgetProps) => p.runId ?? p['run-id'] ?? 'run-001';

  const emitDecision = (status: 'approved' | 'rejected') => {
    const tabbableCount = getTabbableElements(cardEl).length;
    decision.set(status);
    const host = (cardEl?.getRootNode() as ShadowRoot | undefined)?.host;
    host?.dispatchEvent(
      new CustomEvent('blokd-decision', {
        bubbles: true,
        composed: true,
        detail: {
          runId: resolveRunId(props),
          status,
          note: note.peek(),
          tabbableCount,
        },
      }),
    );
  };

  for (props of ctx) {
    const resolved = decision();
    const activeRunId = resolveRunId(props);
    yield (
      <section
        class="card"
        aria-label={props.title ?? 'Approval Required'}
        ref={(el: HTMLElement | null) => {
          cardEl = el;
        }}
      >
        <div class="header">
          <div class="title-wrap">
            <Icon icon={ShieldAlert} size={17} />
            <span>{props.title ?? 'Approval Required'}</span>
          </div>
          <span class="run-badge">{activeRunId}</span>
        </div>

        {resolved ? (
          <p class="resolved" role="status">
            Decision recorded: {resolved}
          </p>
        ) : (
          <>
            <label class="note-label">
              Reviewer note
              <input
                class="note-input"
                type="text"
                placeholder="Optional audit comment"
                value={note()}
                onInput={(e: Event) => note.set((e.currentTarget as HTMLInputElement).value)}
              />
            </label>
            <div class="actions">
              <button type="button" class="btn-reject" onClick={() => emitDecision('rejected')}>
                <Icon icon={X} size={14} />
                Reject
              </button>
              <button type="button" class="btn-approve" onClick={() => emitDecision('approved')}>
                <Icon icon={Check} size={14} />
                Approve
              </button>
            </div>
          </>
        )}
      </section>
    );
  }
}

defineElement('blokd-approval-widget', FlowApprovalWidget, {
  props: { title: 'string', runId: 'string', 'run-id': 'string' },
  shadow: true,
  styles: sheet,
});
