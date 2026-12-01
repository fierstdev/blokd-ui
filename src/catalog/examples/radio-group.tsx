import { scope, signal } from '@fierst/blokd';
import { RadioGroup, RadioGroupItem } from '../../ui/component/radio-group';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .box { width: min(100%, 22rem); display: grid; gap: 0.75rem; }
  .note { font-size: 0.85rem; color: var(--blokd-on-surface-subtle); }
`;

export function* Demo() {
  const plan = signal('pro');
  return () => (
    <div class={wrap}>
      <div class="box">
        <RadioGroup
          name="plan"
          value={plan()}
          onValueChange={(v) => plan.set(v)}
          ariaLabel="Billing tier"
        >
          <RadioGroupItem
            value="starter"
            label="Starter"
            description="For personal side projects."
          />
          <RadioGroupItem
            value="pro"
            label="Pro"
            description="Unlimited seats and preview links."
          />
          <RadioGroupItem
            value="enterprise"
            label="Enterprise"
            description="SAML SSO and SLA guarantees."
          />
        </RadioGroup>
        <div class="note">Selected plan: {plan()}</div>
      </div>
    </div>
  );
}
