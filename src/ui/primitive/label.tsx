import type { View } from '@fierst/blokd';
import { Slot, mergeProps } from './slot';

export interface LabelPrimitiveProps {
  htmlFor?: string;
  for?: string;
  asChild?: boolean;
  children?: View;
  class?: string;
  className?: string;
  onMouseDown?: (event: MouseEvent) => void;
  [attribute: string]: unknown;
}

export function LabelPrimitive({
  htmlFor,
  for: id,
  asChild,
  children,
  onMouseDown,
  ...attributes
}: LabelPrimitiveProps): View {
  function mouseDown(event: MouseEvent) {
    const target = event.target as Element | null;
    if (target?.closest('button,input,select,textarea')) return;
    onMouseDown?.(event);
    if (!event.defaultPrevented && event.detail > 1) event.preventDefault();
  }

  const merged = mergeProps({ for: htmlFor ?? id, onMouseDown: mouseDown }, attributes);
  if (asChild) {
    return <Slot {...merged}>{children}</Slot>;
  }
  return <label {...merged}>{children}</label>;
}
