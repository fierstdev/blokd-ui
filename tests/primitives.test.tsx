import { describe, expect, it, vi } from 'vite-plus/test';
import { renderToString } from '@fierst/blokd/ssr';
import {
  DirectionProvider,
  HiddenFormInput,
  IdScopeProvider,
  Portal,
  Presence,
  Slot,
  VisuallyHidden,
  cn,
  composeEventHandlers,
  composeRefs,
  computeFloatingPosition,
  createControllableState,
  createScopedIds,
  createStrictContext,
  mergeProps,
  useDirection,
  useId,
} from '../src/ui/primitive';

describe('PR-01: Slot, event, ref, class & style composition', () => {
  it('merges class values and skips falsy tokens cleanly', () => {
    expect(cn('btn', undefined, false, ['px-3', null, { active: true, hidden: false }])).toBe(
      'btn px-3 active',
    );
  });

  it('calls user handler before primitive handler and honors defaultPrevented', () => {
    const order: string[] = [];
    const composed = composeEventHandlers<Event>(
      (e) => {
        order.push('user');
        e.preventDefault();
      },
      () => {
        order.push('primitive');
      },
    );

    const ev = new Event('click', { cancelable: true });
    composed(ev);
    expect(order).toEqual(['user']);

    const unguarded = composeEventHandlers<Event>(
      (e) => {
        order.push('user2');
        e.preventDefault();
      },
      () => {
        order.push('primitive2');
      },
      { checkForDefaultPrevented: false },
    );
    unguarded(new Event('click', { cancelable: true }));
    expect(order).toEqual(['user', 'user2', 'primitive2']);
  });

  it('composes refs and merges styles, classes, and handlers deterministically', () => {
    const seen: unknown[] = [];
    const r1 = (el: Element | null) => seen.push(['r1', el]);
    const r2 = (el: Element | null) => seen.push(['r2', el]);
    const mergedRef = composeRefs(r1, undefined, r2);
    mergedRef?.(null);
    expect(seen).toEqual([
      ['r1', null],
      ['r2', null],
    ]);

    const merged = mergeProps(
      { class: 'slot-a', style: 'display: flex;', 'data-state': 'open' },
      { className: 'child-b', style: 'gap: 8px' },
    );
    expect(merged.class).toBe('slot-a child-b');
    expect(merged.className).toBeUndefined();
    expect(merged.style).toBe('display: flex; gap: 8px');
    expect(merged['data-state']).toBe('open');
  });

  it('clones a Blokd component child via <Slot> and rejects invalid multiple children', () => {
    function CustomButton(props: { label?: string; class?: string; 'aria-expanded'?: boolean }) {
      return (
        <button class={props.class} aria-expanded={props['aria-expanded']}>
          {props.label}
        </button>
      );
    }

    const html = renderToString(
      <Slot class="primitive-trigger" aria-expanded={true}>
        <CustomButton class="user-btn" label="Open dialog" />
      </Slot>,
      { revive: false },
    );
    expect(html).toContain('class="primitive-trigger user-btn"');
    expect(html).toContain('aria-expanded="true"');
    expect(html).toContain('Open dialog');

    expect(() =>
      renderToString(
        <Slot>
          <CustomButton label="One" />
          <CustomButton label="Two" />
        </Slot>,
        { revive: false },
      ),
    ).toThrow(/expected a single child/);

    expect(() => renderToString(<Slot>{'plain string' as never}</Slot>, { revive: false })).toThrow(
      /requires a Blokd component child/,
    );
  });
});

describe('PR-02: Deterministic IDs & strict compound context', () => {
  it('produces identical IDs across repeated SSR renders without cross-request drift', () => {
    function Widget() {
      const a = useId(undefined, 'dialog');
      const b = useId(undefined, 'title');
      const explicit = useId('custom-id', 'desc');
      const scoped = createScopedIds(a);
      return (
        <div
          id={a}
          aria-labelledby={b}
          aria-describedby={explicit}
          data-item={scoped.next('opt')}
        />
      );
    }

    const firstRender = renderToString(
      <IdScopeProvider prefix="req">
        <Widget />
      </IdScopeProvider>,
      { revive: false },
    );
    const secondRender = renderToString(
      <IdScopeProvider prefix="req">
        <Widget />
      </IdScopeProvider>,
      { revive: false },
    );

    expect(firstRender).toBe(secondRender);
    expect(firstRender).toContain('id="req-dialog-1"');
    expect(firstRender).toContain('aria-labelledby="req-title-2"');
    expect(firstRender).toContain('aria-describedby="custom-id"');
    expect(firstRender).toContain('data-item="req-dialog-1-opt-1"');
  });

  it('throws a clear diagnostic when a strict compound child renders outside its Root', () => {
    const [, useDialogCtx] = createStrictContext<{ open: boolean }>('Dialog.Root');
    function OrphanTrigger() {
      const ctx = useDialogCtx('Dialog.Trigger');
      return <button>{String(ctx.open)}</button>;
    }

    expect(() => renderToString(<OrphanTrigger />, { revive: false })).toThrow(
      '[Blokd UI] <Dialog.Trigger> must be used within <Dialog.Root>.',
    );
  });
});

describe('PR-03: Controllable state precedence', () => {
  it('manages uncontrolled state, deduplicates identical values, and resets to defaultProp', () => {
    const onChange = vi.fn();
    const state = createControllableState({
      prop: () => undefined,
      defaultProp: 'tab-1',
      onChange,
    });

    expect(state.isControlled).toBe(false);
    expect(state()).toBe('tab-1');

    state.set('tab-1');
    expect(onChange).not.toHaveBeenCalled();

    state.set('tab-2');
    expect(state()).toBe('tab-2');
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenLastCalledWith('tab-2');

    state.reset();
    expect(state()).toBe('tab-1');
  });

  it('reads authoritative parent prop without stale mirroring and warns on mode switch', () => {
    let parentOpen: boolean | undefined = false;
    const onChange = vi.fn();
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

    try {
      const state = createControllableState({
        prop: () => parentOpen,
        defaultProp: false,
        onChange,
        caller: 'Dialog',
      });

      expect(state.isControlled).toBe(true);
      state.set(true);
      // Parent has NOT updated `parentOpen` yet — controlled state must remain false!
      expect(state()).toBe(false);
      expect(onChange).toHaveBeenCalledWith(true);

      parentOpen = true;
      expect(state()).toBe(true);

      parentOpen = undefined;
      expect(state()).toBe(false);
      expect(warnSpy).toHaveBeenCalledWith(
        expect.stringContaining('Dialog changed from controlled to uncontrolled'),
      );
    } finally {
      warnSpy.mockRestore();
    }
  });
});

describe('PR-04, PR-05, PR-10, PR-11 & PR-12: SSR purity & geometry solver', () => {
  it('flips and shifts floating coordinates near viewport boundaries and mirrors RTL logical sides', () => {
    const viewport = { left: 0, top: 0, width: 400, height: 300 };
    const bottomEdgeAnchor = {
      top: 250,
      bottom: 282,
      left: 310,
      right: 390,
      width: 80,
      height: 32,
      x: 310,
      y: 250,
      toJSON: () => ({}),
    };

    const flipped = computeFloatingPosition(
      bottomEdgeAnchor,
      { width: 180, height: 120 },
      viewport,
      { side: 'bottom', align: 'start', collisionPadding: 8 },
    );
    expect(flipped.side).toBe('top');
    expect(flipped.x).toBe(212); // 400 - 8 - 180

    const rtlLogical = computeFloatingPosition(
      {
        top: 100,
        bottom: 132,
        left: 180,
        right: 240,
        width: 60,
        height: 32,
        x: 180,
        y: 100,
        toJSON: () => ({}),
      },
      { width: 100, height: 60 },
      viewport,
      { side: 'inline-start', dir: 'rtl' },
    );
    expect(rtlLogical.side).toBe('right');
  });

  it('keeps Portal, Presence, HiddenFormInput, DirectionProvider, and VisuallyHidden SSR-pure', () => {
    function DirConsumer() {
      const dir = useDirection();
      return <span data-dir={dir}>RTL content</span>;
    }

    const ssrHtml = renderToString(
      <DirectionProvider dir="rtl">
        <DirConsumer />
        <VisuallyHidden>Accessible hint</VisuallyHidden>
        <HiddenFormInput name="plan" value="pro" form="checkout-form" required />
        <HiddenFormInput value="ignored-without-name" />
        <Presence present={false}>
          <div>Hidden when closed</div>
        </Presence>
        <Portal>
          <div>Client-only overlay</div>
        </Portal>
      </DirectionProvider>,
      { revive: false },
    );

    expect(ssrHtml).toContain('data-dir="rtl"');
    expect(ssrHtml).toContain('Accessible hint');
    expect(ssrHtml).toContain('name="plan"');
    expect(ssrHtml).toContain('form="checkout-form"');
    expect(ssrHtml).not.toContain('ignored-without-name');
    expect(ssrHtml).not.toContain('Hidden when closed');
    expect(ssrHtml).not.toContain('Client-only overlay');
  });
});
