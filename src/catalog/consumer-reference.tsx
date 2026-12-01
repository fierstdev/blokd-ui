import { scope, signal } from '@fierst/blokd';
import { AlertDialog } from '../ui/component/alert-dialog';
import { Badge } from '../ui/component/badge';
import { Breadcrumb } from '../ui/component/breadcrumb';
import { Button } from '../ui/component/button';
import { Card } from '../ui/component/card';
import { Checkbox } from '../ui/component/checkbox';
import { Dialog } from '../ui/component/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/component/dropdown-menu';
import { Input } from '../ui/component/input';
import { Select } from '../ui/component/select';
import { Switch } from '../ui/component/switch';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/component/table';
import { Tabs } from '../ui/component/tabs';
import { Textarea } from '../ui/component/textarea';
import { Toaster, toast } from '../ui/component/toast';

interface Member {
  id: string;
  name: string;
  email: string;
  role: string;
}

const layoutScope = scope`
  :scope {
    max-width: 56rem;
    margin: 0 auto;
    padding: 2rem 1.25rem;
    display: grid;
    gap: 1.5rem;
  }
  .top-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }
  .title { margin: 0; font-size: 1.5rem; letter-spacing: -0.025em; }
  .form-grid { display: grid; gap: 1rem; }
  .form-actions { display: flex; justify-content: flex-end; gap: 0.5rem; }
  .error-banner {
    padding: 0.65rem 0.85rem;
    border-radius: var(--blokd-radius-sm);
    background: var(--blokd-danger-subtle);
    color: var(--blokd-on-danger-subtle);
    border: 1px solid var(--blokd-danger-border);
    font-size: 0.84rem;
  }
`;

export function* ConsumerReferenceApp() {
  const members = signal<Member[]>([
    { id: 'm-1', name: 'Ada Lovelace', email: 'ada@fierst.dev', role: 'Owner' },
    { id: 'm-2', name: 'Grace Hopper', email: 'grace@fierst.dev', role: 'Maintainer' },
  ]);
  const inviteOpen = signal(false);
  const inviteName = signal('');
  const inviteEmail = signal('');
  const inviteRole = signal('Editor');
  const revokeTarget = signal<Member | null>(null);

  const formError = signal<string | null>(null);
  const savedPayload = signal<string>('');

  return () => (
    <main class={layoutScope} data-testid="consumer-reference">
      <Breadcrumb
        items={[
          { label: 'Workspace', href: '#workspace' },
          { label: 'Settings', href: '#settings' },
          { label: 'Account & Team' },
        ]}
      />

      <div class="top-row">
        <h1 class="title">Workspace Administration</h1>
        <Button data-testid="open-invite-dialog" onClick={() => inviteOpen.set(true)}>
          Invite Member
        </Button>
      </div>

      <Tabs
        items={[
          {
            id: 'team',
            label: 'Team Directory',
            content: () => (
              <Card title="Active Members" description="Manage collaborator roles and access.">
                <Table aria-label="Team members">
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {members().map((member) => (
                      <TableRow key={member.id}>
                        <TableCell>{member.name}</TableCell>
                        <TableCell>{member.email}</TableCell>
                        <TableCell>
                          <Badge>{member.role}</Badge>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu id={`actions-${member.id}`}>
                            <DropdownMenuTrigger size="xs" variant="outline">
                              Manage {member.name}
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onSelect={() => revokeTarget.set(member)}>
                                Revoke access
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            ),
          },
          {
            id: 'preferences',
            label: 'Account Form',
            content: () => (
              <Card
                title="Organization Preferences"
                description="Validated form exercising Input, Select, Switch, Checkbox, and Textarea."
              >
                <form
                  class="form-grid"
                  data-testid="account-form"
                  noValidate
                  onSubmit={(e: SubmitEvent) => {
                    e.preventDefault();
                    const formEl = e.currentTarget as HTMLFormElement;
                    const fd = new FormData(formEl);
                    const readField = (key: string): string => {
                      const val = fd.get(key);
                      return typeof val === 'string' ? val.trim() : '';
                    };
                    const billingEmail = readField('billingEmail');
                    const plan = readField('plan');
                    const agreed = fd.get('agreeTerms') === 'yes';

                    if (!billingEmail || !billingEmail.includes('@')) {
                      formError.set('Please enter a valid billing email address.');
                      return;
                    }
                    if (!agreed) {
                      formError.set('Please accept the workspace terms before saving.');
                      return;
                    }

                    formError.set(null);
                    const summary = JSON.stringify({
                      billingEmail,
                      plan,
                      auditAlerts: fd.get('auditAlerts') === 'enabled',
                      notes: readField('notes'),
                    });
                    savedPayload.set(summary);
                    toast.success('Preferences saved', billingEmail);
                  }}
                >
                  {formError() ? (
                    <div class="error-banner" role="alert" data-testid="form-error">
                      {formError()}
                    </div>
                  ) : null}

                  <Input
                    name="billingEmail"
                    type="email"
                    label="Billing email"
                    placeholder="billing@fierst.dev"
                    required
                  />

                  <Select
                    name="plan"
                    label="Subscription tier"
                    defaultValue="pro"
                    options={[
                      { value: 'starter', label: 'Starter' },
                      { value: 'pro', label: 'Pro Team' },
                      { value: 'enterprise', label: 'Enterprise' },
                    ]}
                  />

                  <Switch
                    name="auditAlerts"
                    value="enabled"
                    defaultChecked
                    label="Security audit alerts"
                    description="Notify workspace owners when roles change."
                  />

                  <label
                    style={{
                      display: 'grid',
                      gap: '0.35rem',
                      fontSize: '0.85rem',
                      fontWeight: '500',
                    }}
                  >
                    Deployment notes
                    <Textarea name="notes" placeholder="Optional rollout window..." />
                  </label>

                  <Checkbox
                    name="agreeTerms"
                    value="yes"
                    label="I confirm these organization billing settings"
                  />

                  <div class="form-actions">
                    <Button
                      type="reset"
                      variant="outline"
                      onClick={() => {
                        formError.set(null);
                        savedPayload.set('');
                      }}
                    >
                      Reset
                    </Button>
                    <Button type="submit" data-testid="save-account-btn">
                      Save Preferences
                    </Button>
                  </div>

                  <output data-testid="saved-payload">{savedPayload()}</output>
                </form>
              </Card>
            ),
          },
        ]}
      />

      <Dialog
        open={inviteOpen}
        title="Invite team member"
        description="Send an invitation to join this workspace."
        footer={
          <>
            <Button variant="outline" onClick={() => inviteOpen.set(false)}>
              Cancel
            </Button>
            <Button
              data-testid="confirm-invite-btn"
              onClick={() => {
                const name = inviteName.peek().trim();
                const email = inviteEmail.peek().trim();
                if (!name || !email) return;
                members.update((list) => [
                  ...list,
                  {
                    id: `m-${Date.now()}`,
                    name,
                    email,
                    role: inviteRole.peek(),
                  },
                ]);
                inviteName.set('');
                inviteEmail.set('');
                inviteOpen.set(false);
                toast.success('Invitation sent', email);
              }}
            >
              Send Invite
            </Button>
          </>
        }
      >
        <Input
          label="Full name"
          placeholder="Margaret Hamilton"
          value={inviteName()}
          onInput={(e: Event) => inviteName.set((e.target as HTMLInputElement).value)}
        />
        <Input
          label="Work email"
          type="email"
          placeholder="margaret@fierst.dev"
          value={inviteEmail()}
          onInput={(e: Event) => inviteEmail.set((e.target as HTMLInputElement).value)}
        />
        <Select
          label="Assigned role"
          value={inviteRole()}
          onChange={(next) => inviteRole.set(next)}
          options={[
            { value: 'Editor', label: 'Editor' },
            { value: 'Maintainer', label: 'Maintainer' },
            { value: 'Viewer', label: 'Viewer' },
          ]}
        />
      </Dialog>

      <AlertDialog
        open={[
          () => revokeTarget() !== null,
          (v: boolean) => {
            if (!v) revokeTarget.set(null);
          },
        ]}
        title="Revoke member access?"
        description={`Remove ${revokeTarget()?.name ?? 'this member'} from the workspace immediately.`}
        confirmLabel="Revoke Access"
        onConfirm={() => {
          const target = revokeTarget.peek();
          if (target) {
            members.update((list) => list.filter((m) => m.id !== target.id));
          }
          revokeTarget.set(null);
        }}
      />

      <Toaster />
    </main>
  );
}
