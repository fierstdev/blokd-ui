// PR-11 — Native Form Association (`FormData`, Constraint Validation, Disabled Exclusion & `<form>` Reset)
import type { Ctx } from '@fierst/blokd';

export interface HiddenFormInputProps {
  /** Field `name`; when omitted, no hidden input is rendered (preventing duplicate/nameless form entries) */
  name?: string;
  /** Submitted string value (defaults to `'on'` for checkable controls or `''` for text/select controls) */
  value?: string;
  /** Boolean checked state for `Checkbox`, `Switch`, or `RadioGroup`; omit for value-based controls (`Select`, `Slider`) */
  checked?: boolean;
  /** Native `indeterminate` state for tri-state checkboxes */
  indeterminate?: boolean;
  /** Excludes field from `FormData` and constraint validation when true */
  disabled?: boolean;
  /** Enables native HTML5 constraint validation (`form.checkValidity()` / `:invalid`) */
  required?: boolean;
  /** Explicit owning `<form id="...">` association when rendered outside the `<form>` subtree */
  form?: string;
  /** Invoked when the owning `<form>` fires a `reset` event */
  onReset?: () => void;
}

const HIDDEN_INPUT_STYLE = {
  position: 'absolute',
  pointerEvents: 'none',
  opacity: '0',
  margin: '-1px',
  width: '1px',
  height: '1px',
  overflow: 'hidden',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
  border: '0',
  padding: '0',
} as const;

/**
 * Associates a custom accessible control (`Checkbox`, `Switch`, `RadioGroup`, `Select`, `Slider`)
 * with native `<form>` `FormData`, `required` validation, `disabled` exclusion, and `form.reset()` (`PR-11`).
 */
export function* HiddenFormInput(props: HiddenFormInputProps, ctx: Ctx<HiddenFormInputProps>) {
  let inputEl: HTMLInputElement | null = null;
  let boundForm: HTMLFormElement | null = null;
  let prevSyncedValue: string | undefined;
  let prevSyncedChecked: boolean | undefined;
  let didMount = false;

  const handleFormReset = () => {
    // Wait a microtask so native form reset completes before notifying controllable state
    queueMicrotask(() => {
      props.onReset?.();
    });
  };

  const detachForm = () => {
    if (boundForm) {
      boundForm.removeEventListener('reset', handleFormReset);
      boundForm = null;
    }
  };

  ctx.onCleanup(detachForm);

  const syncDomAndForm = () => {
    if (!inputEl || !inputEl.isConnected) {
      detachForm();
      return;
    }

    const nextForm = inputEl.form ?? inputEl.closest('form');
    if (nextForm !== boundForm) {
      detachForm();
      boundForm = nextForm;
      boundForm?.addEventListener('reset', handleFormReset);
    }

    const isCheckable = props.checked !== undefined || props.indeterminate !== undefined;
    const nextValue = props.value ?? (isCheckable ? 'on' : '');
    const nextChecked = Boolean(props.checked);

    inputEl.indeterminate = Boolean(props.indeterminate);

    if (!didMount) {
      didMount = true;
      prevSyncedValue = nextValue;
      prevSyncedChecked = nextChecked;
      return;
    }

    const changed = isCheckable
      ? prevSyncedChecked !== nextChecked || prevSyncedValue !== nextValue
      : prevSyncedValue !== nextValue;

    prevSyncedValue = nextValue;
    prevSyncedChecked = nextChecked;

    if (changed) {
      inputEl.dispatchEvent(new Event('change', { bubbles: true }));
    }
  };

  return () => {
    if (!props.name) {
      detachForm();
      return null;
    }

    const isCheckable = props.checked !== undefined || props.indeterminate !== undefined;
    const resolvedValue = props.value ?? (isCheckable ? 'on' : '');
    const formAttr: Record<string, string> = props.form ? { form: props.form } : {};

    ctx.afterRender(syncDomAndForm);

    if (isCheckable) {
      return (
        <input
          {...formAttr}
          ref={(el: HTMLInputElement | null) => {
            inputEl = el;
          }}
          type="checkbox"
          tabIndex={-1}
          aria-hidden="true"
          data-blokd-hidden-input=""
          name={props.name}
          value={resolvedValue}
          checked={Boolean(props.checked)}
          disabled={props.disabled}
          required={props.required}
          style={HIDDEN_INPUT_STYLE}
          onChange={(e: Event) => {
            // Prevent synthetic loop if native label click reaches hidden input directly
            e.stopPropagation();
          }}
        />
      );
    }

    return (
      <input
        {...formAttr}
        ref={(el: HTMLInputElement | null) => {
          inputEl = el;
        }}
        type="text"
        tabIndex={-1}
        aria-hidden="true"
        data-blokd-hidden-input=""
        name={props.name}
        value={resolvedValue}
        disabled={props.disabled}
        required={props.required}
        readOnly={!props.required}
        style={HIDDEN_INPUT_STYLE}
      />
    );
  };
}
