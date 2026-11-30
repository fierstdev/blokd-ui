import type { View } from '@fierst/blokd';

export function SeparatorPrimitive({
  orientation = 'horizontal',
  decorative = false,
  children,
  ...attributes
}: {
  orientation?: 'horizontal' | 'vertical';
  decorative?: boolean;
  class?: string;
  children?: View;
}) {
  const direction = orientation === 'vertical' ? 'vertical' : 'horizontal';
  return (
    <div
      {...attributes}
      data-orientation={direction}
      role={decorative ? 'none' : 'separator'}
      aria-orientation={!decorative && direction === 'vertical' ? 'vertical' : undefined}
    >
      {children}
    </div>
  );
}
