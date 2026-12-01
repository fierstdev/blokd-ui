import type { View } from '@fierst/blokd';
import { Slot, mergeProps } from './slot';

export interface SeparatorPrimitiveProps {
  orientation?: 'horizontal' | 'vertical';
  decorative?: boolean;
  asChild?: boolean;
  class?: string;
  className?: string;
  children?: View;
  [attribute: string]: unknown;
}

export function SeparatorPrimitive({
  orientation = 'horizontal',
  decorative = false,
  asChild,
  children,
  ...attributes
}: SeparatorPrimitiveProps): View {
  const direction = orientation === 'vertical' ? 'vertical' : 'horizontal';
  const merged = mergeProps(
    {
      'data-orientation': direction,
      role: decorative ? 'none' : 'separator',
      'aria-orientation': !decorative && direction === 'vertical' ? 'vertical' : undefined,
    },
    attributes,
  );

  if (asChild) {
    return <Slot {...merged}>{children}</Slot>;
  }
  return <div {...merged}>{children}</div>;
}
