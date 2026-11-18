// import { useMemo, useState } from 'react';
// import { Check, ChevronsUpDown, Minus, Plus, Trash2, UserPlus, X } from 'lucide-react';
// import { useData } from '../../context/DataContext';
// import { COUNTRIES, countryByIso, dialFor } from '../../data/countries';
// // shadcn components
// import { Badge } from '../../components/ui/badge';
// import { Button } from '../../components/ui/button';
// import { Checkbox } from '../../components/ui/checkbox';
// import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from '../../components/ui/command';
// import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../../components/ui/dialog';
// import { Input } from '../../components/ui/input';
// import { Label } from '../../components/ui/label';
// import { Popover, PopoverContent, PopoverTrigger } from '../../components/ui/popover';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
// import { Separator } from '../../components/ui/separator';
// import { Textarea } from '../../components/ui/textarea';
// import { cn } from 'lib/utils';

// // Login/Notify/Email Sync are on hold (same as your ContactForm) — flip to true to enable.
// const CONTACT_LOGIN_FEATURES_ENABLED = false;
// const TAX_FIELDS = [
//   { name: 'tpSocial', label: 'TP_Social' }, { name: 'tpDob', label: 'TP_DoB' }, { name: 'resState', label: 'Res_State' },
//   { name: 'tpDayPhone', label: 'TP_Day_Phone' }, { name: 'tpOccupation', label: 'TP_Occupation' },
// ];
// const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((v || '').trim());
// const joinName = (...p) => p.map((s) => (s || '').trim()).filter(Boolean).join(' ');

// let seq = 1;
// const uid = (p) => `${p}-${Date.now().toString(36)}${(seq += 1).toString(36)}`;
// const newPhone = (country = 'US') => ({ id: uid('ph'), country, number: '', type: 'Mobile' });
// /** A blank new-contact card (same fields as your ContactForm). */
// export const emptyContact = () => ({
//   key: uid('new'), firstName: '', middleName: '', lastName: '', company: '', note: '', ssn: '',
//   tpSocial: '', tpDob: '', resState: '', tpDayPhone: '', tpOccupation: '',
//   email: '', login: false, notify: false, emailSync: false, tags: [],
//   phones: [newPhone()], address: { country: '', street: '', city: '', state: '', zip: '' },
// });

// /* ---------- SSN (your rules) ---------- */
// export const formatSSN = (value) => {
//   const v = String(value).replace(/\D/g, '').slice(0, 9);
//   if (v.length > 5) return `${v.slice(0, 3)}-${v.slice(3, 5)}-${v.slice(5)}`;
//   if (v.length > 3) return `${v.slice(0, 3)}-${v.slice(3)}`;
//   return v;
// };
// export const validateSSN = (value) => {
//   const c = String(value || '').replace(/-/g, '');
//   if (!c) return '';
//   if (c.length !== 9) return 'SSN must be 9 digits';
//   if (/^(000|666|9\d{2})/.test(c)) return 'Invalid SSN starting digits';
//   if (/^\d{3}00\d{4}$/.test(c)) return 'Invalid SSN middle digits';
//   if (/^\d{5}0000$/.test(c)) return 'Invalid SSN last digits';
//   return '';
// };

// /** Validate the new contacts → { errors: { [key]: { field: msg } }, first: 'Contact #1: …' } */
// export function validateNewContacts(list) {
//   const errors = {};
//   let first = '';
//   list.forEach((c, i) => {
//     const e = {};
//     const note = (msg) => { if (!first) first = `Contact #${i + 1}: ${msg}`; };
//     if (!c.firstName.trim()) { e.firstName = 'First name is required'; note('First name is required'); }
//     if (!c.lastName.trim()) { e.lastName = 'Last name is required'; note('Last name is required'); }
//     const hasPhone = c.phones.some((p) => p.number.trim());
//     if (!c.email.trim() && !hasPhone) { e.email = 'Email or phone number is required'; e.phones = e.email; note('Email or phone number is required'); }
//     if (c.email.trim() && !isEmail(c.email)) { e.email = 'Enter a valid email address'; note('Invalid email address'); }
//     const ssn = validateSSN(c.ssn);
//     if (ssn) { e.ssn = ssn; note(ssn); }
//     if (Object.keys(e).length) errors[c.key] = e;
//   });
//   return { errors, first };
// }

// /** The new-contact card → a DataContext contact (the Contacts page's shape). */
// export function toContactRecord(c) {
//   const { key, ...rest } = c;
//   return {
//     ...rest,
//     firstName: c.firstName.trim(), middleName: c.middleName.trim(), lastName: c.lastName.trim(),
//     contactName: joinName(c.firstName, c.middleName, c.lastName), company: c.company.trim(), email: c.email.trim(),
//     phones: c.phones.filter((p) => p.number.trim()).map((p, i) => ({ ...p, number: p.number.trim(), primary: i === 0 })),
//   };
// }

// function Field({ id, label, required, hint, error, className, children }) {
//   return (
//     <div className={cn('flex flex-col gap-1.5', className)}>
//       <Label htmlFor={id} className="text-xs font-medium">{label}{required && <span className="text-destructive"> *</span>}</Label>
//       {children}
//       {error ? <p id={`${id}-error`} className="text-xs text-destructive">{error}</p> : hint && <p id={`${id}-hint`} className="text-xs text-muted-foreground">{hint}</p>}
//     </div>
//   );
// }

// /** Searchable multi-select of the account's tags (DataContext), can create a tag. */
// function TagPicker({ id, value, onChange }) {
//   const { tags = [], createTag } = useData();
//   const [open, setOpen] = useState(false);
//   const [q, setQ] = useState('');
//   const byId = new Map(tags.map((t) => [t.value, t]));
//   const toggle = (v) => onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
//   const canCreate = q.trim() && !tags.some((t) => t.label.toLowerCase() === q.trim().toLowerCase());
//   return (
//     <div className="flex flex-col gap-2">
//       <Popover open={open} onOpenChange={(o) => { setOpen(o); if (!o) setQ(''); }}>
//         <PopoverTrigger asChild>
//           <Button id={id} type="button" variant="outline" role="combobox" aria-expanded={open} className="h-10 w-full justify-between font-normal text-muted-foreground">
//             {value.length ? `${value.length} tag${value.length === 1 ? '' : 's'} selected` : 'Select tags'}<ChevronsUpDown className="opacity-50" aria-hidden="true" />
//           </Button>
//         </PopoverTrigger>
//         <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start" onEscapeKeyDown={(e) => e.stopPropagation()}>
//           <Command>
//             <CommandInput placeholder="Search tags…" value={q} onValueChange={setQ} />
//             <CommandList>
//               <CommandEmpty>No tags found</CommandEmpty>
//               {tags.map((t) => (
//                 <CommandItem key={t.value} value={t.label} onSelect={() => toggle(t.value)}>
//                   <span className="size-2.5 rounded-full" style={{ background: t.color }} aria-hidden="true" />{t.label}
//                   {value.includes(t.value) && <Check className="ml-auto size-4" aria-hidden="true" />}
//                 </CommandItem>
//               ))}
//               {canCreate && createTag && (
//                 <CommandItem value={`create ${q}`} onSelect={() => { onChange([...value, createTag(q.trim())]); setQ(''); }}>
//                   <Plus className="size-4" aria-hidden="true" />Create tag “{q.trim()}”
//                 </CommandItem>
//               )}
//             </CommandList>
//           </Command>
//         </PopoverContent>
//       </Popover>
//       {value.length > 0 && (
//         <ul className="flex flex-wrap gap-1.5" aria-label="Selected tags">
//           {value.map((v) => (
//             <li key={v}><Badge variant="secondary" className="gap-1 pr-1 font-normal">{byId.get(v)?.label || v}
//               <button type="button" onClick={() => toggle(v)} aria-label={`Remove tag ${byId.get(v)?.label || v}`} className="rounded p-0.5 hover:bg-background"><X className="size-3" /></button>
//             </Badge></li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// /** "Link existing" — DataContext contacts, searchable, multi-select. */
// function LinkContactsDialog({ open, onClose, exclude, onLink }) {
//   const { contacts = [] } = useData();
//   const [picked, setPicked] = useState([]);
//   const choices = useMemo(() => contacts.filter((c) => !exclude.includes(c.id)), [contacts, exclude]);
//   const toggle = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
//   const close = () => { setPicked([]); onClose(); };
//   return (
//     <Dialog open={open} onOpenChange={(o) => !o && close()}>
//       <DialogContent className="max-w-lg">
//         <DialogHeader>
//           <DialogTitle>Link existing contacts</DialogTitle>
//           <DialogDescription>Choose people already in your Contacts to add to this account.</DialogDescription>
//         </DialogHeader>
//         <Command className="rounded-md border">
//           <CommandInput placeholder="Search name, email or company…" />
//           <CommandList className="max-h-72">
//             <CommandEmpty>No contacts found</CommandEmpty>
//             {choices.map((c) => {
//               const on = picked.includes(c.id);
//               return (
//                 <CommandItem key={c.id} value={`${c.contactName} ${c.email} ${c.company}`} onSelect={() => toggle(c.id)} aria-selected={on}>
//                   <Checkbox checked={on} tabIndex={-1} aria-hidden="true" className="pointer-events-none" />
//                   <span className="min-w-0 flex-1">
//                     <span className="block truncate font-medium">{c.contactName}</span>
//                     <span className="block truncate text-xs text-muted-foreground">{[c.email, c.company].filter(Boolean).join(' · ')}</span>
//                   </span>
//                 </CommandItem>
//               );
//             })}
//           </CommandList>
//         </Command>
//         <DialogFooter>
//           <Button type="button" variant="outline" onClick={close}>Cancel</Button>
//           <Button type="button" disabled={!picked.length} onClick={() => { onLink(picked); setPicked([]); onClose(); }}>
//             {picked.length ? `Link ${picked.length} contact${picked.length === 1 ? '' : 's'}` : 'Link contacts'}
//           </Button>
//         </DialogFooter>
//       </DialogContent>
//     </Dialog>
//   );
// }

// /**
//  * Add Account → Contacts step (shadcn).
//  * linked: DataContext contact ids · newContacts: cards (see emptyContact) · primary: 'ex:<id>' | 'new:<key>'
//  */
// export default function AccountContactsStep({ companyName, linked, setLinked, newContacts, setNewContacts, primary, setPrimary, errors = {}, setErrors, message }) {
//   const { contacts = [] } = useData();
//   const [linking, setLinking] = useState(false);
//   const byId = new Map(contacts.map((c) => [c.id, c]));
//   const total = linked.length + newContacts.length;
//   const clearErr = (key, ...fields) => setErrors?.((e) => { const n = { ...e }; if (n[key]) { n[key] = { ...n[key] }; fields.forEach((f) => delete n[key][f]); } delete n.form; return n; });
//   const update = (key, changes, ...clear) => { setNewContacts((list) => list.map((c) => (c.key === key ? { ...c, ...changes } : c))); clearErr(key, ...Object.keys(changes), ...clear); };
//   const setPhone = (key, phoneId, changes) => setNewContacts((list) => list.map((c) => (c.key === key ? { ...c, phones: c.phones.map((p) => (p.id === phoneId ? { ...p, ...changes } : p)) } : c)));
//   const removeNew = (key) => { setNewContacts((l) => l.filter((c) => c.key !== key)); if (primary === `new:${key}`) setPrimary(''); };
//   const unlink = (id) => { setLinked((l) => l.filter((x) => x !== id)); if (primary === `ex:${id}`) setPrimary(''); };
//   const addNew = () => { const c = emptyContact(); setNewContacts((l) => [...l, c]); if (!total) setPrimary(`new:${c.key}`); };
//   const PrimaryControl = ({ pkey, name }) => (primary === pkey
//     ? <Badge>Primary</Badge>
//     : <Button type="button" variant="link" size="sm" className="h-auto px-1" onClick={() => setPrimary(pkey)} aria-label={`Make ${name || 'this contact'} the primary contact`}>Make primary</Button>);

//   return (
//     <div className="flex flex-col gap-5">
//       <div className="flex flex-wrap items-start justify-between gap-3">
//         <div>
//           <h3 className="text-base font-semibold">Contacts</h3>
//           <p className="text-sm text-muted-foreground">Link people from your Contacts or add new ones{companyName ? ` for ${companyName}` : ''}. The primary contact’s email is used for the account.</p>
//         </div>
//         <Button type="button" variant="outline" size="sm" onClick={() => setLinking(true)}><UserPlus aria-hidden="true" />Link existing</Button>
//       </div>

//       {message && <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-sm font-medium text-destructive">{message}</p>}

//       {/* Linked existing contacts */}
//       {linked.length > 0 && (
//         <section aria-label="Linked contacts" className="flex flex-col gap-2">
//           <h4 className="text-sm font-semibold">Linked contacts <span className="font-normal text-muted-foreground">({linked.length})</span></h4>
//           <ul className="flex flex-col divide-y rounded-lg border">
//             {linked.map((id) => {
//               const c = byId.get(id);
//               return (
//                 <li key={id} className={cn('flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-3', primary === `ex:${id}` && 'bg-primary/5')}>
//                   <div className="min-w-0 flex-1">
//                     <p className="truncate font-medium">{c?.contactName || id}</p>
//                     <p className="truncate text-xs text-muted-foreground">{[c?.email, c?.company].filter(Boolean).join(' · ') || 'No email'}</p>
//                   </div>
//                   <PrimaryControl pkey={`ex:${id}`} name={c?.contactName} />
//                   <Button type="button" variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => unlink(id)} aria-label={`Unlink ${c?.contactName || id}`}><X className="size-4" /></Button>
//                 </li>
//               );
//             })}
//           </ul>
//         </section>
//       )}

//       {/* New contacts */}
//       <section aria-label="New contacts" className="flex flex-col gap-4">
//         <div>
//           <h4 className="text-sm font-semibold">New contacts</h4>
//           <p className="text-xs text-muted-foreground">Fill in details for any new contacts to create. They’re added to your Contacts too.</p>
//         </div>

//         {newContacts.map((c, i) => {
//           const er = errors[c.key] || {};
//           const f = (name) => `${c.key}-${name}`;
//           const name = joinName(c.firstName, c.middleName, c.lastName);
//           return (
//             <fieldset key={c.key} className={cn('overflow-hidden rounded-lg border bg-card', primary === `new:${c.key}` && 'border-primary/50')}>
//               <legend className="sr-only">Contact #{i + 1}</legend>
//               <div className="flex items-center justify-between gap-2 border-b bg-muted/30 px-4 py-3">
//                 <div className="flex items-center gap-2 text-sm font-semibold">Contact #{i + 1}<Badge variant="outline" className="font-normal">New</Badge></div>
//                 <div className="flex items-center gap-1">
//                   <PrimaryControl pkey={`new:${c.key}`} name={name || `contact #${i + 1}`} />
//                   <Button type="button" variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => removeNew(c.key)} aria-label={`Remove contact #${i + 1}`}><Trash2 className="size-4" /></Button>
//                 </div>
//               </div>

//               <div className="flex flex-col gap-4 p-4">
//                 <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
//                   <Field id={f('first')} label="First Name" required error={er.firstName}>
//                     <Input id={f('first')} value={c.firstName} placeholder="First Name" aria-invalid={!!er.firstName} onChange={(e) => update(c.key, { firstName: e.target.value })} />
//                   </Field>
//                   <Field id={f('middle')} label="Middle Name">
//                     <Input id={f('middle')} value={c.middleName} placeholder="Middle Name" onChange={(e) => update(c.key, { middleName: e.target.value })} />
//                   </Field>
//                   <Field id={f('last')} label="Last Name" required error={er.lastName}>
//                     <Input id={f('last')} value={c.lastName} placeholder="Last Name" aria-invalid={!!er.lastName} onChange={(e) => update(c.key, { lastName: e.target.value })} />
//                   </Field>
//                 </div>
//                 <Field id={f('name')} label="Contact Name" hint="Filled in from the name fields.">
//                   <Input id={f('name')} value={name} readOnly className="bg-muted/50 text-muted-foreground" aria-describedby={`${f('name')}-hint`} />
//                 </Field>
//                 <Field id={f('company')} label="Company Name">
//                   <Input id={f('company')} value={c.company} placeholder={companyName || 'Company Name'} onChange={(e) => update(c.key, { company: e.target.value })} />
//                 </Field>
//                 <Field id={f('note')} label="Note">
//                   <Textarea id={f('note')} rows={3} value={c.note} placeholder="Note" className="resize-none" onChange={(e) => update(c.key, { note: e.target.value })} />
//                 </Field>
//                 <Field id={f('ssn')} label="SSN" hint="Format: 123-45-6789" error={er.ssn}>
//                   <Input id={f('ssn')} value={c.ssn} placeholder="123-45-6789" inputMode="numeric" maxLength={11} aria-invalid={!!er.ssn} aria-describedby={`${f('ssn')}-hint`}
//                     onChange={(e) => update(c.key, { ssn: formatSSN(e.target.value) })} />
//                 </Field>
//                 <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//                   {TAX_FIELDS.map((t) => (
//                     <Field key={t.name} id={f(t.name)} label={t.label}>
//                       <Input id={f(t.name)} value={c[t.name]} placeholder={t.label} onChange={(e) => update(c.key, { [t.name]: e.target.value })} />
//                     </Field>
//                   ))}
//                 </div>

//                 <Separator />
//                 <Field id={f('email')} label="Email" hint="An email or a phone number is required." error={er.email}>
//                   <Input id={f('email')} type="email" value={c.email} placeholder="Email" aria-invalid={!!er.email} aria-describedby={`${f('email')}-hint`}
//                     onChange={(e) => update(c.key, { email: e.target.value }, 'phones')} />
//                 </Field>
//                 <div className="flex flex-wrap items-center gap-5 rounded-md border bg-muted/30 px-3 py-2.5">
//                   {[['login', 'Login'], ['notify', 'Notify'], ['emailSync', 'Email Sync']].map(([k, l]) => (
//                     <div key={k} className="flex items-center gap-2">
//                       <Checkbox id={f(k)} checked={!!c[k]} disabled={!CONTACT_LOGIN_FEATURES_ENABLED} onCheckedChange={(v) => update(c.key, { [k]: !!v })} />
//                       <Label htmlFor={f(k)} className="text-xs font-normal">{l}</Label>
//                     </div>
//                   ))}
//                   {!CONTACT_LOGIN_FEATURES_ENABLED && <span className="text-xs text-muted-foreground">Coming soon</span>}
//                 </div>
//                 <Field id={f('tags')} label="Tags">
//                   <TagPicker id={f('tags')} value={c.tags} onChange={(tags) => update(c.key, { tags })} />
//                 </Field>

//                 <fieldset className="flex flex-col gap-2">
//                   <legend className="mb-1.5 text-xs font-semibold">Phone Numbers</legend>
//                   {c.phones.map((p, pi) => (
//                     <div key={p.id} className="flex items-center gap-2">
//                       <Select value={p.country} onValueChange={(v) => setPhone(c.key, p.id, { country: v })}>
//                         <SelectTrigger className="h-10 w-[112px] shrink-0" aria-label={`Country code for phone ${pi + 1}`}><SelectValue>{dialFor(p.country) || 'Code'}</SelectValue></SelectTrigger>
//                         <SelectContent className="max-h-72">{COUNTRIES.map((k) => <SelectItem key={k.iso} value={k.iso}>{k.name} {k.dial}</SelectItem>)}</SelectContent>
//                       </Select>
//                       <Input type="tel" value={p.number} placeholder="Phone number" aria-label={`Phone ${pi + 1}`} aria-invalid={!!er.phones}
//                         onChange={(e) => { setPhone(c.key, p.id, { number: e.target.value }); clearErr(c.key, 'phones', 'email'); }} />
//                       <Button type="button" variant="ghost" size="icon" className="h-9 w-9 shrink-0" disabled={c.phones.length === 1}
//                         onClick={() => update(c.key, { phones: c.phones.filter((x) => x.id !== p.id) })} aria-label={`Remove phone ${pi + 1}`}><Minus className="size-4" /></Button>
//                       {pi === c.phones.length - 1 && (
//                         <Button type="button" variant="ghost" size="icon" className="h-9 w-9 shrink-0" onClick={() => update(c.key, { phones: [...c.phones, newPhone(p.country)] })} aria-label="Add a phone number"><Plus className="size-4" /></Button>
//                       )}
//                     </div>
//                   ))}
//                   {er.phones && <p className="text-xs text-destructive">{er.phones}</p>}
//                 </fieldset>

//                 <fieldset className="flex flex-col gap-3">
//                   <legend className="mb-1.5 text-xs font-semibold">Address</legend>
//                   <Field id={f('country')} label="Country">
//                     <Select value={c.address.country || undefined} onValueChange={(v) => update(c.key, { address: { ...c.address, country: v } })}>
//                       <SelectTrigger id={f('country')} className="h-10"><SelectValue placeholder="Select Country">{countryByIso(c.address.country)?.name}</SelectValue></SelectTrigger>
//                       <SelectContent className="max-h-72">{COUNTRIES.map((k) => <SelectItem key={k.iso} value={k.iso}>{k.name}</SelectItem>)}</SelectContent>
//                     </Select>
//                   </Field>
//                   <Field id={f('street')} label="Street Address">
//                     <Input id={f('street')} value={c.address.street} placeholder="Street address" onChange={(e) => update(c.key, { address: { ...c.address, street: e.target.value } })} />
//                   </Field>
//                   <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
//                     {[['city', 'City'], ['state', 'State'], ['zip', 'ZIP Code']].map(([k, l]) => (
//                       <Field key={k} id={f(k)} label={l}>
//                         <Input id={f(k)} value={c.address[k]} placeholder={l} onChange={(e) => update(c.key, { address: { ...c.address, [k]: e.target.value } })} />
//                       </Field>
//                     ))}
//                   </div>
//                 </fieldset>
//               </div>
//             </fieldset>
//           );
//         })}

//         <Button type="button" variant="outline" className="self-start border-dashed" onClick={addNew}><Plus aria-hidden="true" />Add contact</Button>
//       </section>

//       <LinkContactsDialog open={linking} onClose={() => setLinking(false)} exclude={linked}
//         onLink={(ids) => { setLinked((l) => [...l, ...ids]); if (!total && ids[0]) setPrimary(`ex:${ids[0]}`); }} />
//     </div>
//   );
// }
import { useMemo, useState } from 'react';
import { Check, ChevronsUpDown, Minus, Plus, Trash2, UserPlus, X } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { COUNTRIES, countryByIso, dialFor } from '../../data/countries';
// shadcn components
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Checkbox } from '../../components/ui/checkbox';
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from '../../components/ui/command';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '../../components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Separator } from '../../components/ui/separator';
import { Textarea } from '../../components/ui/textarea';
import { cn } from 'lib/utils';

// Login / Notify / Email Sync — set to false to put them on hold again.
const CONTACT_LOGIN_FEATURES_ENABLED = true;
const TAX_FIELDS = [
  { name: 'tpSocial', label: 'TP_Social' }, { name: 'tpDob', label: 'TP_DoB' }, { name: 'resState', label: 'Res_State' },
  { name: 'tpDayPhone', label: 'TP_Day_Phone' }, { name: 'tpOccupation', label: 'TP_Occupation' },
];
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((v || '').trim());
const joinName = (...p) => p.map((s) => (s || '').trim()).filter(Boolean).join(' ');

let seq = 1;
const uid = (p) => `${p}-${Date.now().toString(36)}${(seq += 1).toString(36)}`;
const newPhone = (country = 'US') => ({ id: uid('ph'), country, number: '', type: 'Mobile' });
/** A blank new-contact card (same fields as your ContactForm). */
export const emptyContact = () => ({
  key: uid('new'), firstName: '', middleName: '', lastName: '', company: '', note: '', ssn: '',
  tpSocial: '', tpDob: '', resState: '', tpDayPhone: '', tpOccupation: '',
  email: '', login: false, notify: false, emailSync: false, tags: [],
  phones: [newPhone()], address: { country: '', street: '', city: '', state: '', zip: '' },
});

/* ---------- SSN (your rules) ---------- */
export const formatSSN = (value) => {
  const v = String(value).replace(/\D/g, '').slice(0, 9);
  if (v.length > 5) return `${v.slice(0, 3)}-${v.slice(3, 5)}-${v.slice(5)}`;
  if (v.length > 3) return `${v.slice(0, 3)}-${v.slice(3)}`;
  return v;
};
export const validateSSN = (value) => {
  const c = String(value || '').replace(/-/g, '');
  if (!c) return '';
  if (c.length !== 9) return 'SSN must be 9 digits';
  if (/^(000|666|9\d{2})/.test(c)) return 'Invalid SSN starting digits';
  if (/^\d{3}00\d{4}$/.test(c)) return 'Invalid SSN middle digits';
  if (/^\d{5}0000$/.test(c)) return 'Invalid SSN last digits';
  return '';
};

/** Validate the new contacts → { errors: { [key]: { field: msg } }, first: 'Contact #1: …' } */
export function validateNewContacts(list) {
  const errors = {};
  let first = '';
  list.forEach((c, i) => {
    const e = {};
    const note = (msg) => { if (!first) first = `Contact #${i + 1}: ${msg}`; };
    if (!c.firstName.trim()) { e.firstName = 'First name is required'; note('First name is required'); }
    if (!c.lastName.trim()) { e.lastName = 'Last name is required'; note('Last name is required'); }
    const hasPhone = c.phones.some((p) => p.number.trim());
    if (!c.email.trim() && !hasPhone) { e.email = 'Email or phone number is required'; e.phones = e.email; note('Email or phone number is required'); }
    if (c.email.trim() && !isEmail(c.email)) { e.email = 'Enter a valid email address'; note('Invalid email address'); }
    if (c.login && !c.email.trim()) { e.email = 'Login needs an email address — the portal invitation is sent there'; note('Login needs an email address'); }
    const ssn = validateSSN(c.ssn);
    if (ssn) { e.ssn = ssn; note(ssn); }
    if (Object.keys(e).length) errors[c.key] = e;
  });
  return { errors, first };
}

/** The new-contact card → a DataContext contact (the Contacts page's shape). */
export function toContactRecord(c) {
  const { key, ...rest } = c;
  return {
    ...rest,
    firstName: c.firstName.trim(), middleName: c.middleName.trim(), lastName: c.lastName.trim(),
    contactName: joinName(c.firstName, c.middleName, c.lastName), company: c.company.trim(), email: c.email.trim(),
    phones: c.phones.filter((p) => p.number.trim()).map((p, i) => ({ ...p, number: p.number.trim(), primary: i === 0 })),
  };
}

function Field({ id, label, required, hint, error, className, children }) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <Label htmlFor={id} className="text-xs font-medium">{label}{required && <span className="text-destructive"> *</span>}</Label>
      {children}
      {error ? <p id={`${id}-error`} className="text-xs text-destructive">{error}</p> : hint && <p id={`${id}-hint`} className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

/** Searchable multi-select of the account's tags (DataContext), can create a tag. */
function TagPicker({ id, value, onChange }) {
  const { tags = [], createTag } = useData();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const byId = new Map(tags.map((t) => [t.value, t]));
  const toggle = (v) => onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
  const canCreate = q.trim() && !tags.some((t) => t.label.toLowerCase() === q.trim().toLowerCase());
  return (
    <div className="flex flex-col gap-2">
      <Popover open={open} onOpenChange={(o) => { setOpen(o); if (!o) setQ(''); }}>
        <PopoverTrigger asChild>
          <Button id={id} type="button" variant="outline" role="combobox" aria-expanded={open} className="h-10 w-full justify-between font-normal text-muted-foreground">
            {value.length ? `${value.length} tag${value.length === 1 ? '' : 's'} selected` : 'Select tags'}<ChevronsUpDown className="opacity-50" aria-hidden="true" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start" onEscapeKeyDown={(e) => e.stopPropagation()}>
          <Command>
            <CommandInput placeholder="Search tags…" value={q} onValueChange={setQ} />
            <CommandList>
              <CommandEmpty>No tags found</CommandEmpty>
              {tags.map((t) => (
                <CommandItem key={t.value} value={t.label} onSelect={() => toggle(t.value)}>
                  <span className="size-2.5 rounded-full" style={{ background: t.color }} aria-hidden="true" />{t.label}
                  {value.includes(t.value) && <Check className="ml-auto size-4" aria-hidden="true" />}
                </CommandItem>
              ))}
              {canCreate && createTag && (
                <CommandItem value={`create ${q}`} onSelect={() => { onChange([...value, createTag(q.trim())]); setQ(''); }}>
                  <Plus className="size-4" aria-hidden="true" />Create tag “{q.trim()}”
                </CommandItem>
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      {value.length > 0 && (
        <ul className="flex flex-wrap gap-1.5" aria-label="Selected tags">
          {value.map((v) => (
            <li key={v}><Badge variant="secondary" className="gap-1 pr-1 font-normal">{byId.get(v)?.label || v}
              <button type="button" onClick={() => toggle(v)} aria-label={`Remove tag ${byId.get(v)?.label || v}`} className="rounded p-0.5 hover:bg-background"><X className="size-3" /></button>
            </Badge></li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** "Link existing" — DataContext contacts, searchable, multi-select. */
function LinkContactsDialog({ open, onClose, exclude, onLink }) {
  const { contacts = [] } = useData();
  const [picked, setPicked] = useState([]);
  const choices = useMemo(() => contacts.filter((c) => !exclude.includes(c.id)), [contacts, exclude]);
  const toggle = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const close = () => { setPicked([]); onClose(); };
  return (
    <Dialog open={open} onOpenChange={(o) => !o && close()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Link existing contacts</DialogTitle>
          <DialogDescription>Choose people already in your Contacts to add to this account.</DialogDescription>
        </DialogHeader>
        <Command className="rounded-md border">
          <CommandInput placeholder="Search name, email or company…" />
          <CommandList className="max-h-72">
            <CommandEmpty>No contacts found</CommandEmpty>
            {choices.map((c) => {
              const on = picked.includes(c.id);
              return (
                <CommandItem key={c.id} value={`${c.contactName} ${c.email} ${c.company}`} onSelect={() => toggle(c.id)} aria-selected={on}>
                  <Checkbox checked={on} tabIndex={-1} aria-hidden="true" className="pointer-events-none" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{c.contactName}</span>
                    <span className="block truncate text-xs text-muted-foreground">{[c.email, c.company].filter(Boolean).join(' · ')}</span>
                  </span>
                </CommandItem>
              );
            })}
          </CommandList>
        </Command>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={close}>Cancel</Button>
          <Button type="button" disabled={!picked.length} onClick={() => { onLink(picked); setPicked([]); onClose(); }}>
            {picked.length ? `Link ${picked.length} contact${picked.length === 1 ? '' : 's'}` : 'Link contacts'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/**
 * Add Account → Contacts step (shadcn).
 * linked: DataContext contact ids · newContacts: cards (see emptyContact) · primary: 'ex:<id>' | 'new:<key>'
 */
/** Login / Notify / Email Sync of a linked contact: what was ticked here, else what the contact already has. */
export const accessOf = (contact, linkedAccess = {}) => ({
  login: !!(linkedAccess[contact?.id]?.login ?? contact?.login),
  notify: !!(linkedAccess[contact?.id]?.notify ?? contact?.notify),
  emailSync: !!(linkedAccess[contact?.id]?.emailSync ?? contact?.emailSync),
});

/**
 * Contacts step of Add account. Optional: linkedAccess / setLinkedAccess ({ [contactId]: { login, notify, emailSync } })
 * show the Login / Notify / Email Sync checkboxes on linked contacts too.
 */
const REQUIRED_PROPS = ['linked', 'setLinked', 'newContacts', 'setNewContacts', 'setPrimary'];

export default function AccountContactsStep(props) {
  const { companyName, linked = [], setLinked = () => {}, newContacts = [], setNewContacts = () => {}, primary = '', setPrimary = () => {},
    errors = {}, setErrors, message, linkedAccess, setLinkedAccess } = props;
  const { contacts = [] } = useData();
  // The drawer must pass these (see AddAccountDrawer). Say which are missing instead of crashing.
  const missing = REQUIRED_PROPS.filter((k) => props[k] === undefined);
  if (missing.length && process.env.NODE_ENV !== 'production') {
    // eslint-disable-next-line no-console
    console.error(`AccountContactsStep: missing props ${missing.join(', ')} — pass them from AddAccountDrawer (see its "Contacts step" state).`);
  }
  const [linking, setLinking] = useState(false);
  const byId = new Map(contacts.map((c) => [c.id, c]));
  const total = linked.length + newContacts.length;
  const clearErr = (key, ...fields) => setErrors?.((e) => { const n = { ...e }; if (n[key]) { n[key] = { ...n[key] }; fields.forEach((f) => delete n[key][f]); } delete n.form; return n; });
  const update = (key, changes, ...clear) => { setNewContacts((list) => list.map((c) => (c.key === key ? { ...c, ...changes } : c))); clearErr(key, ...Object.keys(changes), ...clear); };
  const setPhone = (key, phoneId, changes) => setNewContacts((list) => list.map((c) => (c.key === key ? { ...c, phones: c.phones.map((p) => (p.id === phoneId ? { ...p, ...changes } : p)) } : c)));
  const removeNew = (key) => { setNewContacts((l) => l.filter((c) => c.key !== key)); if (primary === `new:${key}`) setPrimary(''); };
  const unlink = (id) => { setLinked((l) => l.filter((x) => x !== id)); if (primary === `ex:${id}`) setPrimary(''); };
  const addNew = () => { const c = emptyContact(); setNewContacts((l) => [...l, c]); if (!total) setPrimary(`new:${c.key}`); };
  const PrimaryControl = ({ pkey, name }) => (primary === pkey
    ? <Badge>Primary</Badge>
    : <Button type="button" variant="link" size="sm" className="h-auto px-1" onClick={() => setPrimary(pkey)} aria-label={`Make ${name || 'this contact'} the primary contact`}>Make primary</Button>);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold">Contacts</h3>
          <p className="text-sm text-muted-foreground">Link people from your Contacts or add new ones{companyName ? ` for ${companyName}` : ''}. The primary contact’s email is used for the account.</p>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={() => setLinking(true)}><UserPlus aria-hidden="true" />Link existing</Button>
      </div>

      {missing.length > 0 && process.env.NODE_ENV !== 'production' && (
        <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-sm font-medium text-destructive">
          Contacts step isn’t connected: missing <code>{missing.join(', ')}</code>. Pass them from your AddAccountDrawer.
        </p>
      )}
      {message && <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-sm font-medium text-destructive">{message}</p>}

      {/* Linked existing contacts */}
      {linked.length > 0 && (
        <section aria-label="Linked contacts" className="flex flex-col gap-2">
          <h4 className="text-sm font-semibold">Linked contacts <span className="font-normal text-muted-foreground">({linked.length})</span></h4>
          <ul className="flex flex-col divide-y rounded-lg border">
            {linked.map((id) => {
              const c = byId.get(id);
              return (
                <li key={id} className={cn('flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-3', primary === `ex:${id}` && 'bg-primary/5')}>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{c?.contactName || id}</p>
                    <p className="truncate text-xs text-muted-foreground">{[c?.email, c?.company].filter(Boolean).join(' · ') || 'No email'}</p>
                  </div>
                  {setLinkedAccess && (
                    <div className="flex basis-full flex-wrap items-center gap-4 sm:basis-auto">
                      {[['login', 'Login'], ['notify', 'Notify'], ['emailSync', 'Email Sync']].map(([k, l]) => (
                        <div key={k} className="flex items-center gap-2">
                          <Checkbox id={`ln-${id}-${k}`} checked={accessOf(c, linkedAccess)[k]} disabled={!CONTACT_LOGIN_FEATURES_ENABLED || (k === 'login' && !c?.email)}
                            onCheckedChange={(v) => setLinkedAccess((prev) => ({ ...prev, [id]: { ...accessOf(c, prev), [k]: !!v } }))} />
                          <Label htmlFor={`ln-${id}-${k}`} className="text-xs font-normal">{l}</Label>
                        </div>
                      ))}
                    </div>
                  )}
                  <PrimaryControl pkey={`ex:${id}`} name={c?.contactName} />
                  <Button type="button" variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => unlink(id)} aria-label={`Unlink ${c?.contactName || id}`}><X className="size-4" /></Button>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* New contacts */}
      <section aria-label="New contacts" className="flex flex-col gap-4">
        <div>
          <h4 className="text-sm font-semibold">New contacts</h4>
          <p className="text-xs text-muted-foreground">Fill in details for any new contacts to create. They’re added to your Contacts too.</p>
        </div>

        {newContacts.map((c, i) => {
          const er = errors[c.key] || {};
          const f = (name) => `${c.key}-${name}`;
          const name = joinName(c.firstName, c.middleName, c.lastName);
          return (
            <fieldset key={c.key} className={cn('overflow-hidden rounded-lg border bg-card', primary === `new:${c.key}` && 'border-primary/50')}>
              <legend className="sr-only">Contact #{i + 1}</legend>
              <div className="flex items-center justify-between gap-2 border-b bg-muted/30 px-4 py-3">
                <div className="flex items-center gap-2 text-sm font-semibold">Contact #{i + 1}<Badge variant="outline" className="font-normal">New</Badge></div>
                <div className="flex items-center gap-1">
                  <PrimaryControl pkey={`new:${c.key}`} name={name || `contact #${i + 1}`} />
                  <Button type="button" variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => removeNew(c.key)} aria-label={`Remove contact #${i + 1}`}><Trash2 className="size-4" /></Button>
                </div>
              </div>

              <div className="flex flex-col gap-4 p-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <Field id={f('first')} label="First Name" required error={er.firstName}>
                    <Input id={f('first')} value={c.firstName} placeholder="First Name" aria-invalid={!!er.firstName} onChange={(e) => update(c.key, { firstName: e.target.value })} />
                  </Field>
                  <Field id={f('middle')} label="Middle Name">
                    <Input id={f('middle')} value={c.middleName} placeholder="Middle Name" onChange={(e) => update(c.key, { middleName: e.target.value })} />
                  </Field>
                  <Field id={f('last')} label="Last Name" required error={er.lastName}>
                    <Input id={f('last')} value={c.lastName} placeholder="Last Name" aria-invalid={!!er.lastName} onChange={(e) => update(c.key, { lastName: e.target.value })} />
                  </Field>
                </div>
                <Field id={f('name')} label="Contact Name" hint="Filled in from the name fields.">
                  <Input id={f('name')} value={name} readOnly className="bg-muted/50 text-muted-foreground" aria-describedby={`${f('name')}-hint`} />
                </Field>
                <Field id={f('company')} label="Company Name">
                  <Input id={f('company')} value={c.company} placeholder={companyName || 'Company Name'} onChange={(e) => update(c.key, { company: e.target.value })} />
                </Field>
                <Field id={f('note')} label="Note">
                  <Textarea id={f('note')} rows={3} value={c.note} placeholder="Note" className="resize-none" onChange={(e) => update(c.key, { note: e.target.value })} />
                </Field>
                <Field id={f('ssn')} label="SSN" hint="Format: 123-45-6789" error={er.ssn}>
                  <Input id={f('ssn')} value={c.ssn} placeholder="123-45-6789" inputMode="numeric" maxLength={11} aria-invalid={!!er.ssn} aria-describedby={`${f('ssn')}-hint`}
                    onChange={(e) => update(c.key, { ssn: formatSSN(e.target.value) })} />
                </Field>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {TAX_FIELDS.map((t) => (
                    <Field key={t.name} id={f(t.name)} label={t.label}>
                      <Input id={f(t.name)} value={c[t.name]} placeholder={t.label} onChange={(e) => update(c.key, { [t.name]: e.target.value })} />
                    </Field>
                  ))}
                </div>

                <Separator />
                <Field id={f('email')} label="Email" hint="An email or a phone number is required." error={er.email}>
                  <Input id={f('email')} type="email" value={c.email} placeholder="Email" aria-invalid={!!er.email} aria-describedby={`${f('email')}-hint`}
                    onChange={(e) => update(c.key, { email: e.target.value }, 'phones')} />
                </Field>
                <div className="flex flex-wrap items-center gap-5 rounded-md border bg-muted/30 px-3 py-2.5">
                  {[['login', 'Login'], ['notify', 'Notify'], ['emailSync', 'Email Sync']].map(([k, l]) => (
                    <div key={k} className="flex items-center gap-2">
                      <Checkbox id={f(k)} checked={!!c[k]} disabled={!CONTACT_LOGIN_FEATURES_ENABLED} onCheckedChange={(v) => update(c.key, { [k]: !!v })} />
                      <Label htmlFor={f(k)} className="text-xs font-normal">{l}</Label>
                    </div>
                  ))}
                  {!CONTACT_LOGIN_FEATURES_ENABLED && <span className="text-xs text-muted-foreground">Coming soon</span>}
                  {c.login && <span className="text-xs text-muted-foreground">A portal invitation is sent when you save.</span>}
                </div>
                <Field id={f('tags')} label="Tags">
                  <TagPicker id={f('tags')} value={c.tags} onChange={(tags) => update(c.key, { tags })} />
                </Field>

                <fieldset className="flex flex-col gap-2">
                  <legend className="mb-1.5 text-xs font-semibold">Phone Numbers</legend>
                  {c.phones.map((p, pi) => (
                    <div key={p.id} className="flex items-center gap-2">
                      <Select value={p.country} onValueChange={(v) => setPhone(c.key, p.id, { country: v })}>
                        <SelectTrigger className="h-10 w-[112px] shrink-0" aria-label={`Country code for phone ${pi + 1}`}><SelectValue>{dialFor(p.country) || 'Code'}</SelectValue></SelectTrigger>
                        <SelectContent className="max-h-72">{COUNTRIES.map((k) => <SelectItem key={k.iso} value={k.iso}>{k.name} {k.dial}</SelectItem>)}</SelectContent>
                      </Select>
                      <Input type="tel" value={p.number} placeholder="Phone number" aria-label={`Phone ${pi + 1}`} aria-invalid={!!er.phones}
                        onChange={(e) => { setPhone(c.key, p.id, { number: e.target.value }); clearErr(c.key, 'phones', 'email'); }} />
                      <Button type="button" variant="ghost" size="icon" className="h-9 w-9 shrink-0" disabled={c.phones.length === 1}
                        onClick={() => update(c.key, { phones: c.phones.filter((x) => x.id !== p.id) })} aria-label={`Remove phone ${pi + 1}`}><Minus className="size-4" /></Button>
                      {pi === c.phones.length - 1 && (
                        <Button type="button" variant="ghost" size="icon" className="h-9 w-9 shrink-0" onClick={() => update(c.key, { phones: [...c.phones, newPhone(p.country)] })} aria-label="Add a phone number"><Plus className="size-4" /></Button>
                      )}
                    </div>
                  ))}
                  {er.phones && <p className="text-xs text-destructive">{er.phones}</p>}
                </fieldset>

                <fieldset className="flex flex-col gap-3">
                  <legend className="mb-1.5 text-xs font-semibold">Address</legend>
                  <Field id={f('country')} label="Country">
                    <Select value={c.address.country || undefined} onValueChange={(v) => update(c.key, { address: { ...c.address, country: v } })}>
                      <SelectTrigger id={f('country')} className="h-10"><SelectValue placeholder="Select Country">{countryByIso(c.address.country)?.name}</SelectValue></SelectTrigger>
                      <SelectContent className="max-h-72">{COUNTRIES.map((k) => <SelectItem key={k.iso} value={k.iso}>{k.name}</SelectItem>)}</SelectContent>
                    </Select>
                  </Field>
                  <Field id={f('street')} label="Street Address">
                    <Input id={f('street')} value={c.address.street} placeholder="Street address" onChange={(e) => update(c.key, { address: { ...c.address, street: e.target.value } })} />
                  </Field>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {[['city', 'City'], ['state', 'State'], ['zip', 'ZIP Code']].map(([k, l]) => (
                      <Field key={k} id={f(k)} label={l}>
                        <Input id={f(k)} value={c.address[k]} placeholder={l} onChange={(e) => update(c.key, { address: { ...c.address, [k]: e.target.value } })} />
                      </Field>
                    ))}
                  </div>
                </fieldset>
              </div>
            </fieldset>
          );
        })}

        <Button type="button" variant="outline" className="self-start border-dashed" onClick={addNew}><Plus aria-hidden="true" />Add contact</Button>
      </section>

      <LinkContactsDialog open={linking} onClose={() => setLinking(false)} exclude={linked}
        onLink={(ids) => { setLinked((l) => [...l, ...ids]); if (!total && ids[0]) setPrimary(`ex:${ids[0]}`); }} />
    </div>
  );
}