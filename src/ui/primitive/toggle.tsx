import type { Ctx, View } from '@fierst/blokd';
import { createControllableState } from './controllable';
import { Slot, mergeProps } from './slot';

export interface TogglePrimitiveProps {
  pressed?: boolean;
  defaultPressed?: boolean;
  disabled?: boolean;
  asChild?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  onClick?: (event: MouseEvent) => void;
  class?: string;
  className?: string;
  children?: View;
  [attribute: string]: unknown;
}

export function* TogglePrimitive(props: TogglePrimitiveProps, ctx: Ctx<TogglePrimitiveProps>) {
  const pressedState = createControllableState<boolean>({
    prop: () => props.pressed,
    defaultProp: props.defaultPressed ?? false,
    onChange: (next) => props.onPressedChange?.(next),
    caller: 'TogglePrimitive',
  });

  for (props of ctx) {
    const {
      pressed: _pressed,
      defaultPressed: _initial,
      onPressedChange: _onPressedChange,
      onClick,
      disabled,
      asChild,
      children,
      ...attributes
    } = props;
    const active = pressedState();
    const merged = mergeProps(
      {
        type: asChild ? undefined : 'button',
        disabled,
        'aria-pressed': active,
        'data-state': active ? 'on' : 'off',
        'data-disabled': disabled ? '' : undefined,
        onClick: (event: MouseEvent) => {
          onClick?.(event);
          if (disabled || event.defaultPrevented) return;
          pressedState.set(!active);
        },
      },
      attributes,
    );

    yield asChild ? <Slot {...merged}>{children}</Slot> : <button {...merged}>{children}</button>;
  }
}
