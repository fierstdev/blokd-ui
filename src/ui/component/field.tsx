import '../theme.css';
import { scope, type View } from '@fierst/blokd';
import { Label } from './label';
import { Separator } from './separator';

interface FieldPartProps {
  class?: string;
  children?: View;
  [attribute: string]: unknown;
}
const FieldSetStyle = scope`:scope { display:flex; flex-direction:column; gap:1.5rem; min-inline-size:0; margin:0; border:0; padding:0; }`;
export function FieldSet({ class: extraClass, children, ...attributes }: FieldPartProps) {
  return (
    <fieldset
      {...attributes}
      data-slot="field-set"
      class={[FieldSetStyle, extraClass].filter(Boolean).join(' ')}
    >
      {children}
    </fieldset>
  );
}
const FieldGroupStyle = scope`:scope { display:flex; flex-direction:column; width:100%; gap:1.75rem; container-type:inline-size; }`;
export function FieldGroup({ class: extraClass, children, ...attributes }: FieldPartProps) {
  return (
    <div
      {...attributes}
      data-slot="field-group"
      class={[FieldGroupStyle, extraClass].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  );
}
const FieldContentStyle = scope`:scope { display:flex; flex:1; flex-direction:column; gap:.375rem; line-height:1.375; }`;
export function FieldContent({ class: extraClass, children, ...attributes }: FieldPartProps) {
  return (
    <div
      {...attributes}
      data-slot="field-content"
      class={[FieldContentStyle, extraClass].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  );
}
const FieldTitleStyle = scope`:scope { font-size:.875rem; font-weight:500; line-height:1.375; }`;
export function FieldTitle({ class: extraClass, children, ...attributes }: FieldPartProps) {
  return (
    <div
      {...attributes}
      data-slot="field-title"
      class={[FieldTitleStyle, extraClass].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  );
}
const FieldDescriptionStyle = scope`:scope { margin:0; font-size:.875rem; line-height:1.5; font-weight:400; color:var(--blokd-on-surface-muted); }`;
export function FieldDescription({ class: extraClass, children, ...attributes }: FieldPartProps) {
  return (
    <p
      {...attributes}
      data-slot="field-description"
      class={[FieldDescriptionStyle, extraClass].filter(Boolean).join(' ')}
    >
      {children}
    </p>
  );
}
const layout = scope`
  :scope { display:flex; width:100%; flex-direction:column; gap:.75rem; }
  :scope[data-orientation="horizontal"] { flex-direction:row; align-items:center; }
  @container (min-width:28rem) { :scope[data-orientation="responsive"] { flex-direction:row; align-items:center; } }
  :scope[data-invalid="true"] { color:var(--blokd-danger); }
`;
export function Field({
  orientation = 'vertical',
  class: extraClass,
  children,
  ...attributes
}: FieldPartProps & { orientation?: 'vertical' | 'horizontal' | 'responsive' }) {
  return (
    <div
      role="group"
      {...attributes}
      data-slot="field"
      data-orientation={orientation}
      class={[layout, extraClass].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  );
}
export function FieldLabel({ children, ...props }: Parameters<typeof Label>[0]) {
  return (
    <Label {...props} data-slot="field-label">
      {children}
    </Label>
  );
}
const legend = scope`:scope { margin-bottom:.75rem; padding:0; font-size:1rem; font-weight:500; } :scope[data-variant="label"] { font-size:.875rem; }`;
export function FieldLegend({
  variant = 'legend',
  class: extraClass,
  children,
  ...attributes
}: FieldPartProps & { variant?: 'legend' | 'label' }) {
  return (
    <legend
      {...attributes}
      data-slot="field-legend"
      data-variant={variant}
      class={[legend, extraClass].filter(Boolean).join(' ')}
    >
      {children}
    </legend>
  );
}
const divider = scope`:scope { position:relative; display:grid; align-items:center; min-height:1.25rem; margin-block:-.5rem; } span { position:absolute; justify-self:center; background:var(--blokd-surface); padding-inline:.5rem; color:var(--blokd-on-surface-muted); font-size:.875rem; }`;
export function FieldSeparator({ class: extraClass, children, ...attributes }: FieldPartProps) {
  return (
    <div
      {...attributes}
      data-slot="field-separator"
      class={[divider, extraClass].filter(Boolean).join(' ')}
    >
      <Separator />
      {children && <span>{children}</span>}
    </div>
  );
}
const invalid = scope`:scope { color:var(--blokd-danger); font-size:.875rem; } ul {margin:0; padding-inline-start:1rem;}`;
export function FieldError({
  errors = [],
  class: extraClass,
  children,
  ...attributes
}: FieldPartProps & { errors?: ReadonlyArray<{ message?: string } | undefined> }) {
  const messages = [...new Set(errors.map((error) => error?.message).filter(Boolean))];
  const content =
    children ??
    (messages.length > 1 ? (
      <ul>
        {messages.map((message) => (
          <li key={message}>{message}</li>
        ))}
      </ul>
    ) : (
      messages[0]
    ));
  return content ? (
    <div
      {...attributes}
      data-slot="field-error"
      role="alert"
      class={[invalid, extraClass].filter(Boolean).join(' ')}
    >
      {content}
    </div>
  ) : null;
}
