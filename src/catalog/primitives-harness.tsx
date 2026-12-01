import { defineElement, signal, type Ctx, type View } from '@fierst/blokd';
import {
  DirectionProvider,
  HiddenFormInput,
  Portal,
  Presence,
  Slot,
  announce,
  autoUpdateFloating,
  clearLiveRegions,
  createCollection,
  createControllableState,
  dismissableLayer,
  focusScope,
  getActiveDismissableLayerCount,
  getActiveFloatingCount,
  getActiveFocusScopeCount,
  getScrollLockCount,
  isolateModalOthers,
  lockBodyScroll,
  rovingFocus,
} from '../ui/primitive';

let shadowElementDefined = false;
function ensureShadowTestElement() {
  if (shadowElementDefined || typeof customElements === 'undefined') return;
  if (!customElements.get('blokd-shadow-stop')) {
    defineElement(
      'blokd-shadow-stop',
      function ShadowStop() {
        return <button type="button">Shadow Inner Action</button>;
      },
      { shadow: true },
    );
  }
  shadowElementDefined = true;
}

function SlotTargetButton(props: {
  onClick?: (e: MouseEvent) => void;
  ref?: (el: HTMLButtonElement | null) => void;
  class?: string;
  'data-slot-active'?: string;
  children?: View;
}) {
  return (
    <button
      type="button"
      ref={props.ref}
      class={props.class}
      data-testid="slot-composed-btn"
      data-slot-active={props['data-slot-active']}
      onClick={props.onClick}
    >
      {props.children}
    </button>
  );
}

function* ModalOverlay(
  props: {
    id: string;
    title: string;
    onClose: () => void;
    renderNested?: () => View;
    includeShadowStop?: boolean;
  },
  ctx: Ctx,
) {
  let panelEl: HTMLDivElement | null = null;
  let cleanups: (() => void)[] = [];

  const teardown = () => {
    while (cleanups.length > 0) {
      cleanups.pop()?.();
    }
  };
  ctx.onCleanup(teardown);

  ctx.afterRender(() => {
    if (!panelEl || cleanups.length > 0) return;
    const portalHost = panelEl.closest('[data-blokd-portal]') ?? panelEl;
    cleanups.push(
      focusScope(() => panelEl, {
        trapped: true,
        loop: true,
      }),
    );
    cleanups.push(lockBodyScroll());
    cleanups.push(isolateModalOthers([portalHost]));
    cleanups.push(
      dismissableLayer(() => panelEl, {
        onDismiss: () => props.onClose(),
      }),
    );
  });

  return () => (
    <Portal>
      <div
        ref={(el: HTMLDivElement | null) => {
          panelEl = el;
        }}
        role="dialog"
        aria-modal="true"
        aria-label={props.title}
        data-testid={props.id}
        style={{
          position: 'fixed',
          inset: '40px',
          padding: '16px',
          border: '1px solid currentColor',
        }}
      >
        <h2>{props.title}</h2>
        <button type="button" data-testid={`${props.id}-first`}>
          First {props.id}
        </button>
        {props.includeShadowStop ? <blokd-shadow-stop /> : null}
        <button type="button" data-testid={`${props.id}-close`} onClick={() => props.onClose()}>
          Close {props.id}
        </button>
        {props.renderNested?.()}
      </div>
    </Portal>
  );
}

export function* PrimitivesHarness(_props: Record<string, never>, ctx: Ctx) {
  ensureShadowTestElement();

  // PR-01 state
  const slotLog = signal<string[]>([]);
  const cancelSlotClick = signal(false);
  const refsMatched = signal(false);
  let primitiveBtnRef: HTMLButtonElement | null = null;
  let userBtnRef: HTMLButtonElement | null = null;

  // PR-02 collection state
  const collection = createCollection<{ label: string }>();
  const prepended = signal(false);
  const collectionSnapshot = signal('');

  // PR-04 presence state
  const presenceOpen = signal(false);
  const exitCount = signal(0);

  // PR-05..08 modal + nested stack + ephemeral trigger state
  const outerOpen = signal(false);
  const innerOpen = signal(false);
  const ephemeralTriggerVisible = signal(true);
  const ephemeralModalOpen = signal(false);

  // PR-09 roving focus state
  const rovingRtl = signal(false);
  const disableSecondStop = signal(false);
  const removeThirdStop = signal(false);
  let rovingContainer: HTMLDivElement | null = null;
  let disposeRoving: (() => void) | null = null;

  // PR-10 floating state
  const floatingOpen = signal(false);
  let anchorEl: HTMLButtonElement | null = null;
  let floatingEl: HTMLDivElement | null = null;
  let disposeFloating: (() => void) | null = null;

  // PR-11 form association state
  const customChecked = createControllableState({
    prop: () => undefined,
    defaultProp: false,
  });
  const customDisabled = signal(false);
  const customRequired = signal(false);
  const submittedData = signal('');
  const formValid = signal(true);

  const diagnostics = signal({
    layers: 0,
    scopes: 0,
    locks: 0,
    floating: 0,
    portals: 0,
    liveRegions: 0,
  });

  const refreshDiagnostics = () => {
    diagnostics.set({
      layers: getActiveDismissableLayerCount(),
      scopes: getActiveFocusScopeCount(),
      locks: getScrollLockCount(),
      floating: getActiveFloatingCount(),
      portals: document.querySelectorAll('[data-blokd-portal]').length,
      liveRegions: document.querySelectorAll('[data-blokd-live-region]').length,
    });
  };

  ctx.onCleanup(() => {
    disposeRoving?.();
    disposeFloating?.();
    clearLiveRegions();
  });

  const syncBehaviors = () => {
    if (rovingContainer && !disposeRoving) {
      disposeRoving = rovingFocus(() => rovingContainer, {
        orientation: 'horizontal',
        dir: () => (rovingRtl.peek() ? 'rtl' : 'ltr'),
      });
    }
    if (floatingOpen.peek() && anchorEl && floatingEl && !disposeFloating) {
      disposeFloating = autoUpdateFloating(
        () => anchorEl,
        () => floatingEl,
        { side: 'bottom', align: 'start', collisionPadding: 12, matchTriggerWidth: true },
      );
    } else if (!floatingOpen.peek() && disposeFloating) {
      disposeFloating();
      disposeFloating = null;
    }
  };

  return () => {
    ctx.afterRender(syncBehaviors);
    return (
      <main
        data-testid="primitives-harness"
        style={{ padding: '20px', display: 'grid', gap: '20px' }}
      >
        <h1>Primitives Browser Harness</h1>

        {/* Diagnostics readout */}
        <section aria-label="Diagnostics">
          <button type="button" data-testid="refresh-diagnostics" onClick={refreshDiagnostics}>
            Refresh Diagnostics
          </button>
          <output data-testid="diag-json">{JSON.stringify(diagnostics())}</output>
        </section>

        {/* PR-01: Slot */}
        <section aria-label="PR-01 Slot">
          <button
            type="button"
            data-testid="toggle-cancel-slot"
            onClick={() => cancelSlotClick.update((v) => !v)}
          >
            Cancel: {String(cancelSlotClick())}
          </button>
          <Slot
            class="from-slot"
            data-slot-active="yes"
            ref={(el: HTMLButtonElement | null) => {
              primitiveBtnRef = el;
              refsMatched.set(Boolean(primitiveBtnRef && primitiveBtnRef === userBtnRef));
            }}
            onClick={() => {
              slotLog.update((prev) => [...prev, 'primitive']);
            }}
          >
            <SlotTargetButton
              class="from-user"
              ref={(el) => {
                userBtnRef = el;
                refsMatched.set(Boolean(primitiveBtnRef && primitiveBtnRef === userBtnRef));
              }}
              onClick={(e) => {
                slotLog.update((prev) => [...prev, 'user']);
                if (cancelSlotClick.peek()) e.preventDefault();
              }}
            >
              Compose Action
            </SlotTargetButton>
          </Slot>
          <output data-testid="slot-log">{slotLog().join(',')}</output>
          <output data-testid="slot-refs">{String(refsMatched())}</output>
        </section>

        {/* PR-02: Collection DOM Order */}
        <section aria-label="PR-02 Collection">
          <button
            type="button"
            data-testid="prepend-collection-item"
            onClick={() => prepended.update((v) => !v)}
          >
            Toggle Prepended
          </button>
          <button
            type="button"
            data-testid="read-collection"
            onClick={() => {
              collectionSnapshot.set(
                collection
                  .getItems()
                  .map((i) => i.meta.label)
                  .join(','),
              );
            }}
          >
            Read Collection
          </button>
          <div>
            {prepended() ? (
              <span ref={(el) => collection.register(el, { label: 'Zero' })}>Zero</span>
            ) : null}
            <span ref={(el) => collection.register(el, { label: 'One' })}>One</span>
            <span ref={(el) => collection.register(el, { label: 'Two' })}>Two</span>
          </div>
          <output data-testid="collection-order">{collectionSnapshot()}</output>
        </section>

        {/* PR-04: Presence */}
        <section aria-label="PR-04 Presence">
          <button
            type="button"
            data-testid="toggle-presence"
            onClick={() => presenceOpen.update((v) => !v)}
          >
            Toggle Presence
          </button>
          <Presence
            present={presenceOpen()}
            exitTimeoutMs={250}
            onExitComplete={() => exitCount.update((n) => n + 1)}
          >
            {({ phase, ref }) => (
              <div
                ref={ref}
                data-testid="presence-box"
                data-phase={phase}
                style={{
                  transitionDuration: '120ms',
                  transitionProperty: 'opacity',
                  opacity: phase === 'exiting' ? '0' : '1',
                }}
              >
                Presence Node ({phase})
              </div>
            )}
          </Presence>
          <output data-testid="presence-exits">{String(exitCount())}</output>
        </section>

        {/* PR-05, PR-06, PR-07, PR-08: Nested Modal Stack & Disconnected Trigger */}
        <section aria-label="PR-05-08 Overlays" data-testid="background-section">
          <button type="button" data-testid="open-outer-modal" onClick={() => outerOpen.set(true)}>
            Open Outer Modal
          </button>
          {ephemeralTriggerVisible() ? (
            <button
              type="button"
              data-testid="open-ephemeral-modal"
              onClick={() => {
                ephemeralModalOpen.set(true);
                ephemeralTriggerVisible.set(false);
              }}
            >
              Open From Ephemeral Trigger
            </button>
          ) : null}

          {outerOpen() ? (
            <ModalOverlay
              id="outer-modal"
              title="Outer Modal"
              includeShadowStop
              onClose={() => {
                innerOpen.set(false);
                outerOpen.set(false);
              }}
              renderNested={() => (
                <>
                  <button
                    type="button"
                    data-testid="open-inner-modal"
                    onClick={() => innerOpen.set(true)}
                  >
                    Open Inner Modal
                  </button>
                  {innerOpen() ? (
                    <ModalOverlay
                      id="inner-modal"
                      title="Inner Modal"
                      onClose={() => innerOpen.set(false)}
                    />
                  ) : null}
                </>
              )}
            />
          ) : null}

          {ephemeralModalOpen() ? (
            <ModalOverlay
              id="ephemeral-modal"
              title="Ephemeral Modal"
              onClose={() => ephemeralModalOpen.set(false)}
            />
          ) : null}
        </section>

        {/* PR-09: Roving Tabindex */}
        <section aria-label="PR-09 Roving Focus">
          <button
            type="button"
            data-testid="toggle-roving-rtl"
            onClick={() => rovingRtl.update((v) => !v)}
          >
            RTL: {String(rovingRtl())}
          </button>
          <button
            type="button"
            data-testid="disable-second-stop"
            onClick={() => disableSecondStop.update((v) => !v)}
          >
            Disable Beta
          </button>
          <button
            type="button"
            data-testid="remove-third-stop"
            onClick={() => removeThirdStop.update((v) => !v)}
          >
            Remove Gamma
          </button>
          <div
            role="toolbar"
            aria-label="Formatting"
            dir={rovingRtl() ? 'rtl' : 'ltr'}
            data-testid="roving-toolbar"
            ref={(el: HTMLDivElement | null) => {
              rovingContainer = el;
            }}
          >
            <button type="button" data-roving-item="" data-testid="stop-alpha">
              Alpha
            </button>
            <button
              type="button"
              data-roving-item=""
              data-testid="stop-beta"
              disabled={disableSecondStop()}
            >
              Beta
            </button>
            {!removeThirdStop() ? (
              <button type="button" data-roving-item="" data-testid="stop-gamma">
                Gamma
              </button>
            ) : null}
            <button type="button" data-roving-item="" data-testid="stop-delta">
              Delta
            </button>
          </div>
        </section>

        {/* PR-10: Floating Positioning near bottom-right corner */}
        <section aria-label="PR-10 Floating">
          <button
            type="button"
            data-testid="edge-anchor"
            ref={(el: HTMLButtonElement | null) => {
              anchorEl = el;
            }}
            style={{
              position: 'fixed',
              right: '16px',
              bottom: '16px',
              width: '120px',
              height: '36px',
            }}
            onClick={() => floatingOpen.update((v) => !v)}
          >
            Edge Anchor
          </button>
          {floatingOpen() ? (
            <Portal>
              <div
                ref={(el: HTMLDivElement | null) => {
                  floatingEl = el;
                }}
                data-testid="floating-popup"
                style={{ width: '220px', height: '140px' }}
              >
                Floating Content
              </div>
            </Portal>
          ) : null}
        </section>

        {/* PR-11: Form Control */}
        <section aria-label="PR-11 Form">
          <form
            data-testid="custom-form"
            onSubmit={(e: SubmitEvent) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget as HTMLFormElement);
              submittedData.set(JSON.stringify(Object.fromEntries(fd.entries())));
            }}
          >
            <button
              type="button"
              role="checkbox"
              aria-checked={customChecked()}
              disabled={customDisabled()}
              data-testid="custom-checkbox"
              onClick={() => customChecked.set((v) => !v)}
            >
              Accept Terms ({String(customChecked())})
            </button>
            <HiddenFormInput
              name="terms"
              value="accepted"
              checked={customChecked()}
              disabled={customDisabled()}
              required={customRequired()}
              onReset={() => customChecked.reset()}
            />
            <button type="submit" data-testid="submit-form">
              Submit
            </button>
            <button type="reset" data-testid="reset-form">
              Reset
            </button>
          </form>
          <button
            type="button"
            data-testid="toggle-form-disabled"
            onClick={() => customDisabled.update((v) => !v)}
          >
            Toggle Disabled
          </button>
          <button
            type="button"
            data-testid="toggle-form-required"
            onClick={() => customRequired.update((v) => !v)}
          >
            Toggle Required
          </button>
          <button
            type="button"
            data-testid="check-form-validity"
            onClick={() => {
              const form = document.querySelector<HTMLFormElement>('[data-testid="custom-form"]')!;
              formValid.set(form.checkValidity());
            }}
          >
            Check Validity
          </button>
          <output data-testid="form-data">{submittedData()}</output>
          <output data-testid="form-valid">{String(formValid())}</output>
        </section>

        {/* PR-12: Live Announcer & Direction */}
        <DirectionProvider dir="rtl">
          <section aria-label="PR-12 Announcer">
            <button
              type="button"
              data-testid="announce-polite"
              onClick={() => announce('Changes saved', 'polite')}
            >
              Announce Polite
            </button>
            <button type="button" data-testid="clear-live" onClick={() => clearLiveRegions()}>
              Clear Live Regions
            </button>
          </section>
        </DirectionProvider>
      </main>
    );
  };
}
