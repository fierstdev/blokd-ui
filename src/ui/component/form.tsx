import '../theme.css';
import {
  createContext,
  provide,
  scope,
  signal,
  useContext,
  type Ctx,
  type View,
} from '@fierst/blokd';

const formScope = scope`
  :scope {
    display: grid;
    gap: 1.5rem;
    font-family: var(--blokd-font-sans);
  }
`;

const secScope = scope`
  :scope {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem 1.75rem;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid var(--blokd-border);
  }
  @media (min-width: 768px) {
    :scope.is-split { grid-template-columns: minmax(200px, 34%) minmax(0, 1fr); }
  }
  .fs-title { margin: 0; font-size: 0.94rem; font-weight: 600; color: var(--blokd-on-surface); }
  .fs-desc { margin: 0.25rem 0 0; font-size: 0.82rem; color: var(--blokd-on-surface-muted); line-height: 1.5; }
  .fs-fields { display: grid; gap: 0.95rem; min-width: 0; }
`;

const actScope = scope`
  :scope {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 0.5rem;
    flex-wrap: wrap;
  }
`;

export interface StandardSchemaIssue {
  readonly message: string;
  readonly path?: ReadonlyArray<PropertyKey | { readonly key: PropertyKey }>;
}

export interface StandardSchemaLike<Input = Record<string, unknown>, Output = Input> {
  readonly '~standard': {
    readonly validate: (
      value: unknown,
    ) =>
      | { readonly value?: Output; readonly issues?: ReadonlyArray<StandardSchemaIssue> }
      | Promise<{ readonly value?: Output; readonly issues?: ReadonlyArray<StandardSchemaIssue> }>;
  };
}

export interface FormStateContextValue {
  readonly pending: () => boolean;
  readonly errors: () => Record<string, string>;
}

const FormStateContext = createContext<FormStateContextValue>({
  pending: () => false,
  errors: () => ({}),
});

export function useFormState(): FormStateContextValue {
  return useContext(FormStateContext);
}

export interface FormProps {
  onSubmit?: (e: SubmitEvent, values: Record<string, FormDataEntryValue>) => unknown;
  onValidSubmit?: (values: any, e: SubmitEvent) => unknown;
  onReset?: (e: Event) => void;
  validate?: (
    values: Record<string, FormDataEntryValue>,
    formData: FormData,
  ) => Record<string, string> | Promise<Record<string, string>>;
  schema?: StandardSchemaLike<any, any>;
  noValidate?: boolean;
  class?: string;
  className?: string;
  children?: View;
  [attribute: string]: unknown;
}

export function* Form(props: FormProps, _ctx: Ctx<FormProps>) {
  const pending = signal(false);
  const errors = signal<Record<string, string>>({});

  provide(FormStateContext, {
    pending: () => pending(),
    errors: () => errors(),
  });

  const handleSubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    if (pending.peek()) return;

    const formEl = e.currentTarget as HTMLFormElement;
    const fd = new FormData(formEl);
    const rawValues = Object.fromEntries(fd.entries());

    pending.set(true);
    try {
      let nextErrors: Record<string, string> = {};
      let parsedValue: unknown = rawValues;

      if (props.schema) {
        const res = await props.schema['~standard'].validate(rawValues);
        if (res.issues && res.issues.length > 0) {
          for (const issue of res.issues) {
            const firstSeg = issue.path?.[0];
            const key =
              typeof firstSeg === 'object' && firstSeg !== null && 'key' in firstSeg
                ? String(firstSeg.key)
                : firstSeg !== undefined
                  ? String(firstSeg)
                  : '_form';
            if (!nextErrors[key]) nextErrors[key] = issue.message;
          }
        } else if ('value' in res) {
          parsedValue = res.value;
        }
      }

      if (props.validate) {
        const customErrors = await props.validate(rawValues, fd);
        nextErrors = { ...nextErrors, ...customErrors };
      }

      errors.set(nextErrors);
      if (Object.keys(nextErrors).length > 0) {
        return;
      }

      await props.onValidSubmit?.(parsedValue, e);
      await props.onSubmit?.(e, rawValues);
    } finally {
      pending.set(false);
    }
  };

  return () => {
    const {
      onSubmit: _os,
      onValidSubmit: _ovs,
      onReset,
      validate: _val,
      schema: _sc,
      noValidate,
      class: extraClass,
      className,
      children,
      ...rest
    } = props;

    return (
      <form
        {...rest}
        data-slot="form"
        aria-busy={pending()}
        noValidate={noValidate ?? Boolean(props.schema || props.validate)}
        class={[formScope, extraClass, className].filter(Boolean).join(' ')}
        onSubmit={handleSubmit}
        on:reset={(e: Event) => {
          errors.set({});
          onReset?.(e);
        }}
      >
        {children}
      </form>
    );
  };
}

export function FormSection({
  title,
  description,
  layout = 'split',
  class: extraClass,
  className,
  children,
}: {
  title: string;
  description?: string;
  layout?: 'split' | 'stacked';
  class?: string;
  className?: string;
  children?: View;
}) {
  return (
    <section
      data-slot="form-section"
      class={[secScope, layout === 'split' ? 'is-split' : '', extraClass, className]
        .filter(Boolean)
        .join(' ')}
    >
      <div>
        <div class="fs-title">{title}</div>
        {description ? <p class="fs-desc">{description}</p> : null}
      </div>
      <div class="fs-fields">{children}</div>
    </section>
  );
}

export function FormActions(props: { class?: string; className?: string; children?: View }) {
  return (
    <div
      data-slot="form-actions"
      class={[actScope, props.class, props.className].filter(Boolean).join(' ')}
    >
      {props.children}
    </div>
  );
}
