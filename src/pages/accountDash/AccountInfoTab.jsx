import { useEffect, useMemo, useRef, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { KeyRound, Link2Off, MoreHorizontal, Pencil, Search, ShieldCheck, Star, UserPlus, Users, X } from 'lucide-react';
import ContactDrawer from '../Accounts-Contacts/ContactDrawer';
// your Add Account drawer (edit mode: account={…}) — adjust the path to where YOUR AddAccountDrawer.jsx lives
import AddAccountDrawer from '../Accounts-Contacts/AddAccountDrawer';
import TagChip from '../../components/TagChip';
import { Avatar, Drawer, initials } from '../../components/ui';
// shadcn components
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Checkbox } from '../../components/ui/checkbox';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '../../components/ui/dropdown-menu';
import { Input } from '../../components/ui/input';
import { Switch } from '../../components/ui/switch';
import { toast } from '../../components/ui/sonner';
import { useData } from '../../context/DataContext';
import { formatPhone } from '../../data/countries';
import { cn } from 'lib/utils';

// Login / Notify / Email Sync switches — set to false to put them on hold.
const CONTACT_LOGIN_FEATURES_ENABLED = true;
const norm = (s) => (s || '').trim().toLowerCase();
const joinName = (...p) => p.map((s) => (s || '').trim()).filter(Boolean).join(' ');
let seq = 0;
const linkId = () => `ac-${Date.now().toString(36)}${(seq += 1).toString(36)}`;
const ACTIVATION_BADGES = {
  pending: { label: 'Pending activation', className: 'border-amber-200 bg-amber-100 text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-300' },
  active: { label: 'Active', className: 'border-emerald-200 bg-emerald-100 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300' },
};
const activationStatusOf = (entry) => (entry.activatedAt ? 'active' : 'pending');

/** The account's contacts, each matched to its Contacts record (by contactId, else by email). */
function linkedContacts(account, contacts) {
  // older accounts may have no contacts list yet — show the account's email; an emptied list stays empty
  const list = Array.isArray(account.contacts) ? account.contacts
    : account.email ? [{ id: `${account.id}-main`, email: account.email, firstName: account.name, primary: true }] : [];
  return list.map((entry) => {
    const record = contacts.find((c) => (entry.contactId && c.id === entry.contactId) || (entry.email && norm(c.email) === norm(entry.email))) || null;
    return {
      entry,
      record,
      name: record?.contactName || joinName(entry.firstName, entry.lastName) || entry.email || 'Unnamed contact',
      email: record?.email || entry.email || '',
      phones: record?.phones?.length ? record.phones.map(formatPhone).filter(Boolean).join(' · ') : entry.phone || '',
    };
  });
}

/**
 * Account → Info: account details (avatar, tags, team) and the account's contacts with
 * Login / Notify / Email Sync, link existing contacts, create a contact, unlink, make primary.
 * Data: DataContext (accounts via setAccounts, contacts, tags, pushNotification).
 */
export default function AccountInfoTab() {
  const { account, updateAccount } = useOutletContext();
  const { contacts = [], tags = [], tagById, createTag, setAccounts, pushNotification } = useData();
  const [editing, setEditing] = useState(false);           // the Add Account drawer, in edit mode
  const rows = useMemo(() => linkedContacts(account, contacts), [account, contacts]);
  const accountTags = (account.tags || []).map((id) => tagById?.get(id)).filter(Boolean);

  const [confirm, setConfirm] = useState(null);           // { row, value } — Confirm Access Change
  const [unlinking, setUnlinking] = useState(null);       // row to unlink
  const [linkOpen, setLinkOpen] = useState(false);        // Add Contacts to Account drawer
  const [contactDrawer, setContactDrawer] = useState(null); // 'new' | contact id

  /** Change the account's contact list (and keep the account's email = the primary contact's). */
  const updateContacts = (fn) => setAccounts((list) => list.map((a) => {
    if (a.id !== account.id) return a;
    const next = fn(Array.isArray(a.contacts) ? a.contacts : rows.map((r) => r.entry));
    const main = next.find((c) => c.primary) || next[0];
    return { ...a, contacts: next, email: main?.email || a.email };
  }));
  const setEntry = (entryId, changes) => updateContacts((list) => list.map((c) => (c.id === entryId ? { ...c, ...changes } : c)));

  const askLogin = (row, value) => setConfirm({ row, value });
  const confirmLogin = () => {
    const { row, value } = confirm;
    setEntry(row.entry.id, value ? { login: true, invitedAt: new Date().toISOString(), activatedAt: undefined } : { login: false, invitedAt: undefined, activatedAt: undefined });
    if (value) {
      toast.success(`Portal invitation sent to ${row.email}`);
      pushNotification?.('contact', { title: 'Portal access granted', body: `${row.name} (${account.name}) was invited to the client portal`, accountId: account.id });
    } else toast.success(`Portal access removed for ${row.email}`);
    setConfirm(null);
  };
  const toggle = (row, field, label) => (value) => {
    setEntry(row.entry.id, { [field]: value });
    toast.success(`${label} ${value ? 'on' : 'off'} for ${row.name}`);
  };
  const makePrimary = (row) => { updateContacts((list) => list.map((c) => ({ ...c, primary: c.id === row.entry.id }))); toast.success(`${row.name} is now the primary contact`); };
  const unlink = () => {
    const row = unlinking;
    updateContacts((list) => {
      const next = list.filter((c) => c.id !== row.entry.id);
      if (next.length && !next.some((c) => c.primary)) next[0] = { ...next[0], primary: true };
      return next;
    });
    toast.success(`${row.name} was unlinked from ${account.name}`);
    setUnlinking(null);
  };
  const linkContacts = (records) => {
    updateContacts((list) => [...list, ...records.map((r, i) => ({
      id: linkId(), contactId: r.id, firstName: r.firstName || '', lastName: r.lastName || '', email: r.email || '',
      phone: r.phones?.[0]?.number || '', role: 'Other', primary: !list.length && i === 0, login: false, notify: false, emailSync: false,
    }))]);
    toast.success(`Linked ${records.length} contact${records.length === 1 ? '' : 's'} to ${account.name}`);
    setLinkOpen(false);
  };
  const editAllowed = (row) => !!row.record;

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {/* LEFT — Account Details */}
        <section aria-labelledby="ad-h" className="overflow-hidden rounded-xl border bg-card">
          <div className="flex items-center justify-between border-b px-5 py-4">
            <h2 id="ad-h" className="text-sm font-semibold">Account Details</h2>
            <Button type="button" size="sm" onClick={() => setEditing(true)}><Pencil className="h-3.5 w-3.5" />Edit</Button>
          </div>
          <div className="space-y-5 px-5 py-4">
            <div className="flex items-center gap-4">
              <Avatar text={initials(account.name)} size="lg" />
              <div className="min-w-0">
                <p className="truncate font-semibold">{account.name}</p>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">{[account.company, account.plan && `${account.plan} plan`].filter(Boolean).join(' · ') || 'Client'}</p>
              </div>
            </div>
            <div className="border-t" />
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Tags</p>
              <div className="flex flex-wrap gap-1.5">
                {accountTags.length ? accountTags.map((t) => <TagChip key={t.value} tag={t} size="xs" />) : <span className="text-xs text-muted-foreground">No tags assigned</span>}
              </div>
            </div>
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Team Members</p>
              <div className="flex flex-wrap gap-1.5">
                {(account.team || []).length
                  ? account.team.map((m) => <span key={m} className="inline-flex items-center rounded-full border bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">{m}</span>)
                  : <span className="text-xs text-muted-foreground">No members assigned</span>}
              </div>
            </div>
          </div>
        </section>

        {/* RIGHT — Contacts */}
        <section aria-labelledby="ct-h" className="overflow-hidden rounded-xl border bg-card">
          <div className="flex items-center justify-between border-b px-5 py-4">
            <h2 id="ct-h" className="text-sm font-semibold">Contacts <span className="font-normal text-muted-foreground">({rows.length})</span></h2>
            <Button type="button" size="sm" onClick={() => setLinkOpen(true)}><UserPlus className="h-3.5 w-3.5" />Add Contact</Button>
          </div>

          {rows.length > 0 ? (
            <>
              <div aria-hidden="true" className="hidden grid-cols-[1fr_auto] items-center border-b bg-muted px-5 py-2 sm:grid">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Contact</span>
                <div className="mr-10 flex items-center gap-5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  <span className="w-10 text-center">Login</span><span className="w-10 text-center">Notify</span><span className="w-14 text-center">Email Sync</span>
                </div>
              </div>
              <ul aria-label="Account contacts" className="divide-y">
                {rows.map((row) => {
                  const e = row.entry;
                  const badge = e.login && ACTIVATION_BADGES[activationStatusOf(e)];
                  return (
                    <li key={e.id} className="grid grid-cols-1 items-center gap-3 px-5 py-4 transition-colors hover:bg-muted/30 sm:grid-cols-[1fr_auto]">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          {editAllowed(row)
                            ? <button type="button" onClick={() => setContactDrawer(row.record.id)} className="truncate text-left font-medium hover:text-primary hover:underline">{row.name}</button>
                            : <span className="truncate font-medium">{row.name}</span>}
                          {e.primary && <Badge variant="secondary" className="gap-1"><Star className="h-3 w-3" />Primary</Badge>}
                          {badge && <Badge variant="outline" className={cn('text-[10px] font-medium', badge.className)}>{badge.label}</Badge>}
                        </div>
                        <span className="mt-1 block truncate text-xs text-muted-foreground">{row.email || '—'}</span>
                        <span className="mt-0.5 block truncate text-xs text-muted-foreground" title={row.phones || undefined}>{row.phones || 'No phone number'}</span>
                      </div>
                      <div className="flex items-center gap-4 sm:gap-5">
                        {[['login', 'Login', 'w-10'], ['notify', 'Notify', 'w-10'], ['emailSync', 'Email Sync', 'w-14']].map(([field, label, w]) => (
                          <div key={field} className={cn('flex flex-col items-center gap-1', w)}>
                            <span className="text-[10px] text-muted-foreground sm:hidden">{label}</span>
                            <Switch checked={!!e[field]} aria-label={`${label} for ${row.name}`}
                              disabled={!CONTACT_LOGIN_FEATURES_ENABLED || (field === 'login' && !row.email)}
                              onCheckedChange={field === 'login' ? (v) => askLogin(row, v) : toggle(row, field, label)} />
                          </div>
                        ))}
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8" aria-label={`Actions for ${row.name}`}><MoreHorizontal className="h-4 w-4" /></Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {editAllowed(row) && <DropdownMenuItem onSelect={() => setContactDrawer(row.record.id)}><Pencil className="mr-2 h-4 w-4" />Edit contact</DropdownMenuItem>}
                            {!e.primary && <DropdownMenuItem onSelect={() => makePrimary(row)}><Star className="mr-2 h-4 w-4" />Make primary</DropdownMenuItem>}
                            {e.login && <DropdownMenuItem onSelect={() => toast.success(`Password reset email sent to ${row.email}`)}><KeyRound className="mr-2 h-4 w-4" />Reset password</DropdownMenuItem>}
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => setUnlinking(row)}><Link2Off className="mr-2 h-4 w-4" />Unlink</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </>
          ) : (
            <div className="m-5 flex flex-col items-center justify-center rounded-xl border border-dashed px-6 py-14 text-center">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted" aria-hidden="true"><Users className="h-5 w-5 text-muted-foreground" /></span>
              <p className="font-medium">No contacts linked</p>
              <p className="mt-1 text-sm text-muted-foreground">Add or link contacts to this account.</p>
              <Button type="button" variant="outline" size="sm" className="mt-5" onClick={() => setLinkOpen(true)}>Add Contact</Button>
            </div>
          )}
        </section>
      </div>

      {/* Confirm Access Change */}
      <Dialog open={!!confirm} onOpenChange={(o) => !o && setConfirm(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10" aria-hidden="true"><ShieldCheck className="h-5 w-5 text-primary" /></span>
              <div className="space-y-1 text-left">
                <DialogTitle>Confirm Access Change</DialogTitle>
                <DialogDescription>{confirm && (confirm.value ? `Grant portal login access to ${confirm.row.email}?` : `Remove portal login access from ${confirm.row.email}?`)}</DialogDescription>
              </div>
            </div>
          </DialogHeader>
          {confirm && (
            <div className="rounded-xl border bg-muted/30 px-4 py-3">
              <p className="mb-1 text-xs font-medium uppercase text-muted-foreground">Contact email</p>
              <p className="break-all text-sm font-medium">{confirm.row.email}</p>
              {confirm.value && <p className="mt-2 text-xs text-muted-foreground">They’ll get an email invitation to set up their portal access.</p>}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirm(null)}>Cancel</Button>
            <Button onClick={confirmLogin}>Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Unlink */}
      <Dialog open={!!unlinking} onOpenChange={(o) => !o && setUnlinking(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Unlink {unlinking?.name}?</DialogTitle>
            <DialogDescription>They’re removed from {account.name}. The contact itself stays in your Contacts.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setUnlinking(null)}>Cancel</Button>
            <Button variant="destructive" onClick={unlink}><Link2Off className="h-4 w-4" />Unlink</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {linkOpen && (
        <LinkContactsDrawer account={account} linkedRows={rows} onClose={() => setLinkOpen(false)} onLink={linkContacts}
          onCreate={() => setContactDrawer('new')} creating={contactDrawer === 'new'} />
      )}
      {editing && (
        <AddAccountDrawer account={account} tags={tags} onCreateTag={createTag} onClose={() => setEditing(false)}
          onSave={({ id, ...changes }) => { updateAccount(changes); setEditing(false); toast.success(`${changes.name} was updated`); }} />
      )}
      {contactDrawer && (
        <ContactDrawer contactId={contactDrawer} onClose={() => setContactDrawer(null)}
          onDone={(message) => { setContactDrawer(null); if (message) toast.success(message); }} />
      )}
    </div>
  );
}

/** "Add Contacts to Account": search DataContext contacts not linked yet, tick, Link N. A contact created meanwhile is ticked. */
function LinkContactsDrawer({ account, linkedRows, onClose, onLink, onCreate, creating }) {
  const { contacts = [] } = useData();
  const [q, setQ] = useState('');
  const [picked, setPicked] = useState([]);
  const linkedIds = new Set(linkedRows.map((r) => r.record?.id).filter(Boolean));
  const linkedEmails = new Set(linkedRows.map((r) => norm(r.email)).filter(Boolean));
  const available = contacts.filter((c) => !linkedIds.has(c.id) && !(c.email && linkedEmails.has(norm(c.email))));
  const s = norm(q);
  const shown = available.filter((c) => !s || `${c.contactName} ${c.email || ''} ${c.company || ''}`.toLowerCase().includes(s));
  const toggle = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  // a contact created with "+ Create Contact" gets ticked
  const before = useRef(null);
  useEffect(() => { if (creating) before.current = new Set(contacts.map((c) => c.id)); }, [creating]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!before.current) return;
    const added = contacts.filter((c) => !before.current.has(c.id)).map((c) => c.id);
    if (added.length) { setPicked((p) => [...new Set([...p, ...added])]); before.current = null; }
  }, [contacts]);

  return (
    <Drawer onClose={onClose} label="Add Contacts to Account" width="max-w-[500px]">
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3 border-b px-5 py-4">
          <div className="space-y-0.5">
            <h2 className="text-base font-semibold tracking-tight">Add Contacts to Account</h2>
            <p className="text-xs text-muted-foreground">Search and link existing contacts to {account.name}.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" onClick={onCreate}>+ Create Contact</Button>
            <Button variant="ghost" size="icon" className="h-9 w-9" onClick={onClose} aria-label="Close"><X className="h-4 w-4" /></Button>
          </div>
        </div>
        <div className="border-b px-5 py-4">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or email..." aria-label="Search contacts" className="pl-8" />
          </div>
        </div>
        <ul aria-label="Contacts to link" className="min-h-0 flex-1 space-y-3 overflow-y-auto p-5">
          {shown.map((c) => {
            const on = picked.includes(c.id);
            return (
              <li key={c.id}>
                <label className={cn('flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors', on ? 'border-primary bg-primary/5' : 'hover:bg-accent')}>
                  <Checkbox checked={on} onCheckedChange={() => toggle(c.id)} aria-label={`Select ${c.contactName}`} className="mt-0.5" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="truncate font-medium">{c.contactName}</span>
                      {on && <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] text-primary">Selected</span>}
                    </span>
                    <span className="mt-1 block truncate text-xs text-muted-foreground">{[c.email, c.company].filter(Boolean).join(' · ') || 'No email'}</span>
                  </span>
                </label>
              </li>
            );
          })}
          {!shown.length && (
            <li className="flex flex-col items-center justify-center py-16 text-center">
              <X className="mb-3 h-8 w-8 text-muted-foreground" aria-hidden="true" />
              <p className="font-medium">No contacts found</p>
              <p className="text-sm text-muted-foreground">{available.length ? 'Try another search.' : 'Every contact is already linked — create a new one.'}</p>
            </li>
          )}
        </ul>
        <div className="flex items-center justify-between gap-3 border-t px-5 py-4">
          <span className="text-sm text-muted-foreground">{picked.length ? `${picked.length} contact${picked.length > 1 ? 's' : ''} selected` : 'Select contacts to continue'}</span>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>Cancel</Button>
            <Button disabled={!picked.length} onClick={() => onLink(contacts.filter((c) => picked.includes(c.id)))}>Link{picked.length ? ` ${picked.length}` : ''}</Button>
          </div>
        </div>
      </div>
    </Drawer>
  );
}