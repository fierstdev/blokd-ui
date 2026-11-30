import type { View } from '@fierst/blokd';

export function LabelPrimitive({
  htmlFor,
  for: id,
  children,
  onMouseDown,
  ...attributes
}: {
  htmlFor?: string;
  for?: string;
  children?: View;
  class?: string;
  onMouseDown?: (event: MouseEvent) => void;
}) {
  function mouseDown(event: MouseEvent) {
    if ((event.target as Element).closest('button,input,select,textarea')) return;
    onMouseDown?.(event);
    if (!event.defaultPrevented && event.detail > 1) event.preventDefault();
  }
  return (
    <label {...attributes} for={htmlFor ?? id} onMouseDown={mouseDown}>
      {children}
    </label>
  );
}
