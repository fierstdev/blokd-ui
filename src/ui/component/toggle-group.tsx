import '../theme.css';
import { scope, type Ctx, type View } from '@fierst/blokd';
import { createStrictContext } from '../primitive/context';
import { createControllableState } from '../primitive/controllable';
import { rovingFocus } from '../primitive/roving-focus';
import { Toggle } from './toggle';

interface ToggleGroupContextValue {
  variant: () => 'default' | 'outline';
  size: () => 'default' | 'sm' | 'lg';
  disabled: () => boolean;
  isSelected: (val: string) => boolean;
  toggleValue: (val: string) => void;
}

const [provideToggleGroup, useToggleGroup] =
  createStrictContext<ToggleGroupContextValue>('ToggleGroup');

const groupScope = scope`
  :scope {
    display: inline-flex;
    align-items: center;
    width: fit-content;
    border-radius: var(--blokd-radius-control);
  }
  :scope[data-orientation="vertical"] {
    flex-direction: column;
    align-items: stretch;
  }
  :scope[data-variant="outline"] {
    box-shadow: var(--blokd-shadow-xs);
  }
  :scope[data-variant="default"] {
    gap: 0.25rem;
  }
  :scope[data-variant="outline"][data-orientation="horizontal"] > [data-slot="toggle-group-item"]:not(:first-child) {
    margin-inline-start: -1px;
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }
  :scope[data-variant="outline"][data-orientation="horizontal"] > [data-slot="toggle-group-item"]:not(:last-child) {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }
  :scope > [data-slot="toggle-group-item"]:focus-visible {
    z-index: 1;
  }
`;

export interface ToggleGroupProps {
  type?: 'single' | 'multiple';
  value?: string | readonly string[];
  defaultValue?: string | readonly string[];
  onValueChange?: (value: any) => void;
  variant?: 'default' | 'outline';
  size?: 'default' | 'sm' | 'lg';
  disabled?: boolean;
  rovingFocus?: boolean;
  orientation?: 'horizontal' | 'vertical';
  dir?: 'ltr' | 'rtl';
  loop?: boolean;
  class?: string;
  className?: string;
  children?: View;
  [attribute: string]: unknown;
}

function toArray(val: string | readonly string[] | undefined): string[] {
  if (Array.isArray(val)) return [...val];
  if (typeof val === 'string' && val.length > 0) return [val];
  return [];
}

export function* ToggleGroup(props: ToggleGroupProps, ctx: Ctx<ToggleGroupProps>) {
  const state = createControllableState<string[]>({
    prop: () => (props.value !== undefined ? toArray(props.value) : undefined),
    defaultProp: toArray(props.defaultValue),
    onChange: (next) => {
      if ((props.type ?? 'single') === 'single') {
        props.onValueChange?.(next[0] ?? '');
      } else {
        props.onValueChange?.(next);
      }
    },
    caller: 'ToggleGroup',
  });

  let groupEl: HTMLDivElement | null = null;
  let disposeRoving: (() => void) | null = null;

  provideToggleGroup({
    variant: () => props.variant ?? 'default',
    size: () => props.size ?? 'default',
    disabled: () => Boolean(props.disabled),
    isSelected: (val) => state().includes(val),
    toggleValue: (val) => {
      const current = state.peek();
      const mode = props.type ?? 'single';
      if (mode === 'single') {
        state.set(current.includes(val) ? [] : [val]);
      } else {
        state.set(current.includes(val) ? current.filter((v) => v !== val) : [...current, val]);
      }
    },
  });

  ctx.onCleanup(() => {
    disposeRoving?.();
    disposeRoving = null;
  });

  return () => {
    const orientation = props.orientation ?? 'horizontal';
    const variant = props.variant ?? 'default';

    ctx.afterRender(() => {
      if ((props.rovingFocus ?? true) && groupEl && !disposeRoving) {
        disposeRoving = rovingFocus(() => groupEl, {
          orientation,
          dir: () => props.dir ?? 'ltr',
          loop: props.loop ?? true,
        });
      }
    });

    const {
      type: _t,
      value: _v,
      defaultValue: _dv,
      onValueChange: _ovc,
      variant: _var,
      size: _sz,
      disabled: _dis,
      rovingFocus: _rf,
      orientation: _or,
      dir,
      loop: _loop,
      class: extraClass,
      className,
      children,
      ...rest
    } = props;

    return (
      <div
        {...rest}
        ref={(el: HTMLDivElement | null) => {
          groupEl = el;
        }}
        role="group"
        dir={dir}
        data-slot="toggle-group"
        data-variant={variant}
        data-orientation={orientation}
        class={[groupScope, extraClass, className].filter(Boolean).join(' ')}
      >
        {children}
      </div>
    );
  };
}

export interface ToggleGroupItemProps {
  value: string;
  variant?: 'default' | 'outline';
  size?: 'default' | 'sm' | 'lg';
  disabled?: boolean;
  class?: string;
  className?: string;
  children?: View;
  [attribute: string]: unknown;
}

export function ToggleGroupItem(props: ToggleGroupItemProps): View {
  const group = useToggleGroup('ToggleGroupItem');
  const { value, variant, size, disabled, class: extraClass, className, children, ...rest } = props;
  const isDisabled = Boolean(disabled || group.disabled());
  const pressed = group.isSelected(value);

  return (
    <Toggle
      {...rest}
      data-slot="toggle-group-item"
      data-roving-item=""
      variant={variant ?? group.variant()}
      size={size ?? group.size()}
      disabled={isDisabled}
      pressed={pressed}
      onPressedChange={() => group.toggleValue(value)}
      class={[extraClass, className].filter(Boolean).join(' ')}
    >
      {children}
    </Toggle>
  );
}
