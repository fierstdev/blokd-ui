import type { Ctx, View } from '@fierst/blokd';

export interface TogglePrimitiveProps {
  pressed?: boolean;
  defaultPressed?: boolean;
  disabled?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  onClick?: (event: MouseEvent) => void;
  class?: string;
  children?: View;
  [attribute: string]: unknown;
}

export function* TogglePrimitive(props: TogglePrimitiveProps, ctx: Ctx) {
  let local = props.defaultPressed ?? false;
  for (props of ctx) {
    const {
      pressed,
      defaultPressed: _initial,
      onPressedChange,
      onClick,
      disabled,
      children,
      ...attributes
    } = props;
    const active = pressed ?? local;
    yield (
      <button
        type="button"
        {...attributes}
        disabled={disabled}
        aria-pressed={active}
        data-state={active ? 'on' : 'off'}
        data-disabled={disabled ? '' : undefined}
        onClick={(event: MouseEvent) => {
          onClick?.(event);
          if (disabled || event.defaultPrevented) return;
          if (pressed === undefined) local = !active;
          onPressedChange?.(!active);
        }}
      >
        {children}
      </button>
    );
  }
}
