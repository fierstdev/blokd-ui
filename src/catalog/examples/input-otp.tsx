import { scope, signal } from '@fierst/blokd';
import { InputOTP, InputOTPGroup } from '../../ui/component/input-otp';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .box { display: grid; gap: 0.75rem; justify-items: center; }
  .note { font-size: 0.85rem; color: var(--blokd-on-surface-subtle); }
`;

export function* Demo() {
  const code = signal('42');
  return () => (
    <div class={wrap}>
      <div class="box">
        <InputOTPGroup aria-label="One-time passcode">
          <InputOTP
            length={6}
            name="otp"
            label="One-time passcode"
            value={code()}
            onChange={(v) => code.set(v)}
          />
        </InputOTPGroup>
        <div class="note">Entered code: {code() || '—'}</div>
      </div>
    </div>
  );
}
