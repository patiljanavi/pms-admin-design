// // // import { useState } from 'react';
// // // import { ArrowLeft, ArrowRight, Building2, Check, CircleAlert, Plus, Star, Trash2, UserPlus } from 'lucide-react';
// // // import MultiSelect from '../../components/MultiSelect';
// // // import { Avatar, CloseButton, Drawer, initials } from '../../components/ui';
// // // import { Badge } from '../../components/ui/badge';
// // // import { Button } from '../../components/ui/button';
// // // import { Input } from '../../components/ui/input';
// // // import { Label } from '../../components/ui/label';
// // // import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
// // // import { SimpleTooltip } from '../../components/ui/tooltip';
// // // // import { TEAM_MEMBERS } from '../../data/sampleData';
// // // import TagChip, { chipStyle } from '../../components/TagChip';
// // // import { cn } from 'lib/utils';
// // // import { useData } from '../../context/DataContext';
// // // const STEPS = [
// // //   { label: 'Account', hint: 'Name, company, team and tags' },
// // //   { label: 'Contacts', hint: 'People you will work with' },
// // // ];
// // // const CONTACT_ROLES = ['Owner', 'Director', 'Finance', 'Operations', 'Other'];
// // // let contactSeq = 1;
// // // const newContact = (primary = false) => ({ id: `c-${contactSeq++}`, firstName: '', lastName: '', email: '', phone: '', role: 'Owner', primary });
// // // const isEmail = (v) => /^\S+@\S+\.\S+$/.test(v);

// // // const Req = () => <span className="ml-0.5 text-danger-700" aria-hidden="true">*</span>;

// // // /** Label + control + inline error / hint. */
// // // function Field({ id, label, required, error, hint, className, children }) {
// // //   return (
// // //     <div className={cn('flex flex-col gap-1.5', className)}>
// // //       <Label htmlFor={id}>{label}{required && <Req />}</Label>
// // //       {children}
// // //       {error
// // //         ? <p id={`${id}-error`} className="flex items-center gap-1 text-xs text-danger-700"><CircleAlert className="size-3.5 flex-none" aria-hidden="true" />{error}</p>
// // //         : hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
// // //     </div>
// // //   );
// // // }
// // // const invalid = (id, error) => (error ? { 'aria-invalid': true, 'aria-describedby': `${id}-error` } : {});

// // // /** Card with a heading for grouping form fields. */
// // // function FormSection({ title, description, children, action }) {
// // //   return (
// // //     <section className="rounded-xl border bg-card shadow-card">
// // //       <div className="flex items-start justify-between gap-3 border-b px-5 py-3.5">
// // //         <div>
// // //           <h3 className="text-sm font-semibold">{title}</h3>
// // //           {description && <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>}
// // //         </div>
// // //         {action}
// // //       </div>
// // //       <div className="p-5">{children}</div>
// // //     </section>
// // //   );
// // // }

// // // /** Add account — opens as a right-side drawer, like the account view. */
// // // export default function AddAccountDrawer({ onClose, onSave, tags: tagOptions = [], onCreateTag }) {
// // //  const { teamOptions: TEAM_MEMBERS = [] } = useData(); 
// // //   const [step, setStep] = useState(0);
// // //   const [account, setAccount] = useState({ name: '', company: '', team: [], tags: [] });
// // //   const [contacts, setContacts] = useState([newContact(true)]);
// // //   const [errors, setErrors] = useState({});

// // //   const setA = (k, v) => { setAccount((p) => ({ ...p, [k]: v })); setErrors((e) => ({ ...e, [k]: undefined })); };
// // //   const setC = (id, k, v) => {
// // //     setContacts((list) => list.map((c) => (c.id === id ? { ...c, [k]: v } : c)));
// // //     setErrors((e) => ({ ...e, [`${id}.${k}`]: undefined, contacts: undefined }));
// // //   };
// // //   const makePrimary = (id) => setContacts((list) => list.map((c) => ({ ...c, primary: c.id === id })));
// // //   const removeContact = (id) => setContacts((list) => {
// // //     const next = list.filter((c) => c.id !== id);
// // //     if (next.length && !next.some((c) => c.primary)) next[0] = { ...next[0], primary: true };
// // //     return next;
// // //   });

// // //   const createTag = (label) => onCreateTag?.(label); // shared store creates the tag and returns its id

// // //   const validateAccount = () => {
// // //     const e = {};
// // //     if (!account.name.trim()) e.name = 'Enter an account name.';
// // //     if (!account.company.trim()) e.company = 'Enter the company name.';
// // //     if (!account.team.length) e.team = 'Assign at least one team member.';
// // //     setErrors(e);
// // //     return Object.keys(e).length === 0;
// // //   };
// // //   const validateContacts = () => {
// // //     const e = {};
// // //     if (!contacts.length) e.contacts = 'Add at least one contact.';
// // //     contacts.forEach((c) => {
// // //       if (!c.firstName.trim()) e[`${c.id}.firstName`] = 'Required';
// // //       if (!isEmail(c.email)) e[`${c.id}.email`] = 'Enter a valid email';
// // //     });
// // //     setErrors(e);
// // //     return Object.keys(e).length === 0;
// // //   };

// // //   const next = () => { if (validateAccount()) setStep(1); };
// // //   const save = () => {
// // //     if (!validateContacts()) return;
// // //     const primary = contacts.find((c) => c.primary) || contacts[0];
// // //     onSave({
// // //       name: account.name.trim(),
// // //       company: account.company.trim(),
// // //       email: primary.email,
// // //       team: account.team.map((v) => TEAM_MEMBERS.find((m) => m.value === v)?.label).filter(Boolean),
// // //       tags: account.tags, // tag ids
// // //       contacts,
// // //     });
// // //   };

// // //   const goTo = (i) => { if (i === 1 && step === 0) next(); else setStep(i); };
// // //   const title = account.name.trim() || 'New account';

// // //   return (
// // //     <Drawer onClose={onClose} label="Add account" width="max-w-[640px]">
// // //       {/* Header */}
// // //       <div className="flex flex-none items-start gap-3.5 border-b px-6 py-5">
// // //         {account.name.trim()
// // //           ? <Avatar text={initials(account.name)} size="lg" />
// // //           : <span className="flex size-12 flex-none items-center justify-center rounded-xl border border-brand-100 bg-brand-50 text-brand-700" aria-hidden="true"><UserPlus className="size-5" /></span>}
// // //         <div className="min-w-0 flex-1 pt-0.5">
// // //           <h2 className="truncate text-lg font-semibold tracking-tight">{title}</h2>
// // //           <p className="truncate text-sm text-muted-foreground">
// // //             {account.company.trim()
// // //               ? <span className="inline-flex items-center gap-1.5"><Building2 className="size-3.5" aria-hidden="true" />{account.company.trim()}</span>
// // //               : 'Add a client business, the team looking after it and the people you deal with.'}
// // //           </p>
// // //         </div>
// // //         <CloseButton onClick={onClose} />
// // //       </div>

// // //       {/* Steps */}
// // //       <div role="tablist" aria-label="Add account steps" className="flex flex-none gap-1 border-b px-4 sm:px-5">
// // //         {STEPS.map((s, i) => {
// // //           const done = i < step;
// // //           const current = step === i;
// // //           return (
// // //             <button key={s.label} type="button" role="tab" aria-selected={current} onClick={() => goTo(i)}
// // //               className={cn('relative flex h-12 items-center gap-2.5 px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/50',
// // //                 'after:absolute after:inset-x-2 after:-bottom-px after:h-0.5 after:rounded-full',
// // //                 current ? 'text-foreground after:bg-primary' : 'text-muted-foreground hover:text-foreground')}>
// // //               <span className={cn('flex size-5 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums transition-colors',
// // //                 done ? 'bg-success-700 text-primary-foreground' : current ? 'bg-primary text-primary-foreground' : 'border border-line-strong text-muted-foreground')}>
// // //                 {done ? <Check className="size-3" strokeWidth={3} aria-hidden="true" /> : i + 1}
// // //               </span>
// // //               {s.label}
// // //               <span className="hidden text-xs font-normal text-muted-foreground lg:inline">· {s.hint}</span>
// // //             </button>
// // //           );
// // //         })}
// // //       </div>

// // //       {/* Body */}
// // //       <div className="min-h-0 flex-1 overflow-y-auto bg-canvas px-6 py-5">
// // //         {step === 0 && (
// // //           <div className="flex flex-col gap-4">
// // //             <FormSection title="Account details" description="How the account appears across Harbor.">
// // //               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
// // //                 <Field id="aa-name" label="Account name" required error={errors.name}>
// // //                   <Input id="aa-name" autoFocus value={account.name} onChange={(e) => setA('name', e.target.value)} placeholder="e.g. Northwind Holdings" {...invalid('aa-name', errors.name)} />
// // //                 </Field>
// // //                 <Field id="aa-company" label="Company name" required error={errors.company}>
// // //                   <Input id="aa-company" value={account.company} onChange={(e) => setA('company', e.target.value)} placeholder="Registered company name" {...invalid('aa-company', errors.company)} />
// // //                 </Field>
// // //               </div>
// // //             </FormSection>

// // //             <FormSection title="Team & tags" description="Who looks after this client, and how it's grouped.">
// // //               <div className="flex flex-col gap-4">
// // //                 <MultiSelect
// // //                   label={<>Team members<Req /></>}
// // //                   placeholder="Search team members"
// // //                   options={TEAM_MEMBERS}
// // //                   value={account.team}
// // //                   onChange={(v) => setA('team', v)}
// // //                   error={errors.team}
// // //                   renderOption={(o) => (
// // //                     <span className="flex flex-1 items-center gap-2.5">
// // //                       <Avatar text={initials(o.label)} size="sm" />
// // //                       <span className="flex-1"><span className="block font-medium">{o.label}</span><span className="block text-xs text-muted-foreground">{o.meta}</span></span>
// // //                     </span>
// // //                   )}
// // //                 />
// // //                 <div>
// // //                   <MultiSelect
// // //                     label="Tags"
// // //                     placeholder="Search or create a tag"
// // //                     options={tagOptions}
// // //                     value={account.tags}
// // //                     onChange={(v) => setA('tags', v)}
// // //                     creatable
// // //                     createLabel="Create tag"
// // //                     onCreate={createTag}
// // //                     chipStyle={(o) => chipStyle(o.color)}
// // //                     renderOption={(o) => <TagChip tag={o} />}
// // //                   />
// // //                   <p className="mt-1.5 text-xs text-muted-foreground">Type a new name and press <kbd className="kbd">Enter</kbd> to create a tag.</p>
// // //                 </div>
// // //               </div>
// // //             </FormSection>
// // //           </div>
// // //         )}

// // //         {step === 1 && (
// // //           <div className="flex flex-col gap-4">
// // //             <div className="flex flex-wrap items-baseline justify-between gap-2">
// // //               <p className="text-sm text-muted-foreground">People at <span className="font-medium text-foreground">{account.company || account.name}</span> you'll work with.</p>
// // //               <span className="text-xs text-muted-foreground">{contacts.length} contact{contacts.length === 1 ? '' : 's'}</span>
// // //             </div>
// // //             {errors.contacts && (
// // //               <div role="alert" className="flex items-center gap-2 rounded-lg border border-danger-100 bg-danger-50 px-3.5 py-2.5 text-sm font-medium text-danger-700">
// // //                 <CircleAlert className="size-4 flex-none" aria-hidden="true" />{errors.contacts}
// // //               </div>
// // //             )}

// // //             {contacts.map((c, i) => {
// // //               const fe = errors[`${c.id}.firstName`];
// // //               const ee = errors[`${c.id}.email`];
// // //               return (
// // //                 <fieldset key={c.id} className={cn('rounded-xl border bg-card shadow-card transition-colors', c.primary && 'border-primary/40 ring-1 ring-primary/15')}>
// // //                   <legend className="sr-only">Contact {i + 1}</legend>
// // //                   <div className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5">
// // //                     <div className="flex items-center gap-2.5 text-sm font-medium">
// // //                       <Avatar text={initials(`${c.firstName} ${c.lastName}`.trim() || `${i + 1}`)} size="sm" />
// // //                       {`${c.firstName} ${c.lastName}`.trim() || `Contact ${i + 1}`}
// // //                       {c.primary && <Badge variant="info">Primary</Badge>}
// // //                     </div>
// // //                     <div className="flex items-center gap-1">
// // //                       {!c.primary && <Button type="button" variant="ghost" size="xs" onClick={() => makePrimary(c.id)}><Star />Make primary</Button>}
// // //                       {contacts.length > 1 && (
// // //                         <SimpleTooltip label="Remove contact">
// // //                           <Button type="button" variant="ghost" size="icon-xs" aria-label={`Remove contact ${i + 1}`} onClick={() => removeContact(c.id)}
// // //                             className="text-muted-foreground hover:bg-danger-50 hover:text-danger-700"><Trash2 /></Button>
// // //                         </SimpleTooltip>
// // //                       )}
// // //                     </div>
// // //                   </div>
// // //                   <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2">
// // //                     <Field id={`${c.id}-first`} label="First name" required error={fe}>
// // //                       <Input id={`${c.id}-first`} autoComplete="off" value={c.firstName} onChange={(e) => setC(c.id, 'firstName', e.target.value)} placeholder="Jane" {...invalid(`${c.id}-first`, fe)} />
// // //                     </Field>
// // //                     <Field id={`${c.id}-last`} label="Last name">
// // //                       <Input id={`${c.id}-last`} autoComplete="off" value={c.lastName} onChange={(e) => setC(c.id, 'lastName', e.target.value)} placeholder="Doe" />
// // //                     </Field>
// // //                     <Field id={`${c.id}-email`} label="Email" required error={ee}>
// // //                       <Input id={`${c.id}-email`} type="email" autoComplete="off" value={c.email} onChange={(e) => setC(c.id, 'email', e.target.value)} placeholder="jane@company.com" {...invalid(`${c.id}-email`, ee)} />
// // //                     </Field>
// // //                     <Field id={`${c.id}-phone`} label="Phone">
// // //                       <Input id={`${c.id}-phone`} type="tel" autoComplete="off" value={c.phone} onChange={(e) => setC(c.id, 'phone', e.target.value)} placeholder="[Phone number]" />
// // //                     </Field>
// // //                     <Field id={`${c.id}-role`} label="Role" className="sm:col-span-2">
// // //                       <Select value={c.role} onValueChange={(v) => setC(c.id, 'role', v)}>
// // //                         <SelectTrigger id={`${c.id}-role`}><SelectValue /></SelectTrigger>
// // //                         <SelectContent>{CONTACT_ROLES.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent>
// // //                       </Select>
// // //                     </Field>
// // //                   </div>
// // //                 </fieldset>
// // //               );
// // //             })}

// // //             <button type="button" onClick={() => setContacts((l) => [...l, newContact(l.length === 0)])}
// // //               className="flex h-11 items-center justify-center gap-2 rounded-xl border border-dashed border-line-strong text-sm font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50">
// // //               <Plus className="size-4" aria-hidden="true" />Add another contact
// // //             </button>
// // //           </div>
// // //         )}
// // //       </div>

// // //       {/* Footer */}
// // //       <div className="flex flex-none items-center justify-between gap-2 border-t bg-subtle px-6 py-3.5">
// // //         {step === 0
// // //           ? <Button variant="outline" onClick={onClose}>Cancel</Button>
// // //           : <Button variant="outline" onClick={() => setStep(0)}><ArrowLeft />Back</Button>}
// // //         <div className="flex items-center gap-3">
// // //           <span className="hidden text-xs text-muted-foreground sm:inline">Step {step + 1} of {STEPS.length}</span>
// // //           {step === 0
// // //             ? <Button onClick={next}>Continue to contacts<ArrowRight /></Button>
// // //             : <Button onClick={save}><Check />Save account</Button>}
// // //         </div>
// // //       </div>
// // //     </Drawer>
// // //   );
// // // }


// // import { useState } from 'react';
// // import { ArrowLeft, ArrowRight, Building2, Check, CircleAlert, UserPlus } from 'lucide-react';
// // import MultiSelect from '../../components/MultiSelect';
// // import { Avatar, CloseButton, Drawer, initials } from '../../components/ui';
// // import { Button } from '../../components/ui/button';
// // import { Input } from '../../components/ui/input';
// // import { Label } from '../../components/ui/label';
// // // import { TEAM_MEMBERS } from '../../data/sampleData';
// // import TagChip, { chipStyle } from '../../components/TagChip';
// // import { cn } from 'lib/utils';
// // import { useData } from '../../context/DataContext';
// // import AccountContactsStep, { emptyContact, toContactRecord, validateNewContacts } from './AccountContactsStep';
// // const STEPS = [
// //   { label: 'Account', hint: 'Name, company, team and tags' },
// //   { label: 'Contacts', hint: 'People you will work with' },
// // ];

// // const Req = () => <span className="ml-0.5 text-danger-700" aria-hidden="true">*</span>;

// // /** Label + control + inline error / hint. */
// // function Field({ id, label, required, error, hint, className, children }) {
// //   return (
// //     <div className={cn('flex flex-col gap-1.5', className)}>
// //       <Label htmlFor={id}>{label}{required && <Req />}</Label>
// //       {children}
// //       {error
// //         ? <p id={`${id}-error`} className="flex items-center gap-1 text-xs text-danger-700"><CircleAlert className="size-3.5 flex-none" aria-hidden="true" />{error}</p>
// //         : hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
// //     </div>
// //   );
// // }
// // const invalid = (id, error) => (error ? { 'aria-invalid': true, 'aria-describedby': `${id}-error` } : {});

// // /** Card with a heading for grouping form fields. */
// // function FormSection({ title, description, children, action }) {
// //   return (
// //     <section className="rounded-xl border bg-card shadow-card">
// //       <div className="flex items-start justify-between gap-3 border-b px-5 py-3.5">
// //         <div>
// //           <h3 className="text-sm font-semibold">{title}</h3>
// //           {description && <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>}
// //         </div>
// //         {action}
// //       </div>
// //       <div className="p-5">{children}</div>
// //     </section>
// //   );
// // }

// // /** Add account — opens as a right-side drawer, like the account view. */
// // export default function AddAccountDrawer({ onClose, onSave, tags: tagOptions = [], onCreateTag }) {
// //  const { teamOptions: TEAM_MEMBERS = [], contacts: allContacts = [], saveContact } = useData(); 
// //   const [step, setStep] = useState(0);
// //   const [account, setAccount] = useState({ name: '', company: '', team: [], tags: [] });
// //   // Contacts step: linked = existing DataContext contact ids; newContacts = cards to create; primary = 'ex:<id>' | 'new:<key>'
// //   const [linked, setLinked] = useState([]);
// //   const [newContacts, setNewContacts] = useState(() => [emptyContact()]);
// //   const [primary, setPrimary] = useState(() => `new:${newContacts[0]?.key}`);
// //   const [contactErrors, setContactErrors] = useState({});
// //   const [contactMessage, setContactMessage] = useState('');
// //   const [errors, setErrors] = useState({});

// //   const setA = (k, v) => { setAccount((p) => ({ ...p, [k]: v })); setErrors((e) => ({ ...e, [k]: undefined })); };

// //   const createTag = (label) => onCreateTag?.(label); // shared store creates the tag and returns its id

// //   const validateAccount = () => {
// //     const e = {};
// //     if (!account.name.trim()) e.name = 'Enter an account name.';
// //     if (!account.company.trim()) e.company = 'Enter the company name.';
// //     if (!account.team.length) e.team = 'Assign at least one team member.';
// //     setErrors(e);
// //     return Object.keys(e).length === 0;
// //   };
// //   const validateContacts = () => {
// //     if (!linked.length && !newContacts.length) { setContactMessage('Add at least one contact — link an existing one or add a new one.'); return false; }
// //     const { errors: er, first } = validateNewContacts(newContacts);
// //     setContactErrors(er);
// //     setContactMessage(first);
// //     return !first;
// //   };

// //   const next = () => { if (validateAccount()) setStep(1); };
// //   const save = () => {
// //     if (!validateContacts()) return;
// //     // 1) new contacts become real contacts (Contacts page); 2) the account lists linked + new, primary first
// //     const created = newContacts.map((c) => {
// //       const rec = toContactRecord({ ...c, company: c.company || account.company.trim() });
// //       return { key: `new:${c.key}`, rec: { ...rec, id: saveContact(rec) } };
// //     });
// //     const linkedRecs = linked.map((id) => ({ key: `ex:${id}`, rec: allContacts.find((x) => x.id === id) })).filter((x) => x.rec);
// //     const all = [...linkedRecs, ...created];
// //     const main = all.find((x) => x.key === primary) || all[0];
// //     const contacts = [main, ...all.filter((x) => x !== main)].map(({ rec }, i) => ({
// //       id: rec.id, contactId: rec.id, firstName: rec.firstName, lastName: rec.lastName, email: rec.email || '',
// //       phone: rec.phones?.[0]?.number || '', primary: i === 0,
// //     }));
// //     onSave({
// //       name: account.name.trim(),
// //       company: account.company.trim(),
// //       email: main?.rec.email || '',
// //       team: account.team.map((v) => TEAM_MEMBERS.find((m) => m.value === v)?.label).filter(Boolean),
// //       tags: account.tags, // tag ids
// //       contacts,
// //     });
// //   };

// //   const goTo = (i) => { if (i === 1 && step === 0) next(); else setStep(i); };
// //   const title = account.name.trim() || 'New account';

// //   return (
// //     <Drawer onClose={onClose} label="Add account" width="max-w-[640px]">
// //       {/* Header */}
// //       <div className="flex flex-none items-start gap-3.5 border-b px-6 py-5">
// //         {account.name.trim()
// //           ? <Avatar text={initials(account.name)} size="lg" />
// //           : <span className="flex size-12 flex-none items-center justify-center rounded-xl border border-brand-100 bg-brand-50 text-brand-700" aria-hidden="true"><UserPlus className="size-5" /></span>}
// //         <div className="min-w-0 flex-1 pt-0.5">
// //           <h2 className="truncate text-lg font-semibold tracking-tight">{title}</h2>
// //           <p className="truncate text-sm text-muted-foreground">
// //             {account.company.trim()
// //               ? <span className="inline-flex items-center gap-1.5"><Building2 className="size-3.5" aria-hidden="true" />{account.company.trim()}</span>
// //               : 'Add a client business, the team looking after it and the people you deal with.'}
// //           </p>
// //         </div>
// //         <CloseButton onClick={onClose} />
// //       </div>

// //       {/* Steps */}
// //       <div role="tablist" aria-label="Add account steps" className="flex flex-none gap-1 border-b px-4 sm:px-5">
// //         {STEPS.map((s, i) => {
// //           const done = i < step;
// //           const current = step === i;
// //           return (
// //             <button key={s.label} type="button" role="tab" aria-selected={current} onClick={() => goTo(i)}
// //               className={cn('relative flex h-12 items-center gap-2.5 px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/50',
// //                 'after:absolute after:inset-x-2 after:-bottom-px after:h-0.5 after:rounded-full',
// //                 current ? 'text-foreground after:bg-primary' : 'text-muted-foreground hover:text-foreground')}>
// //               <span className={cn('flex size-5 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums transition-colors',
// //                 done ? 'bg-success-700 text-primary-foreground' : current ? 'bg-primary text-primary-foreground' : 'border border-line-strong text-muted-foreground')}>
// //                 {done ? <Check className="size-3" strokeWidth={3} aria-hidden="true" /> : i + 1}
// //               </span>
// //               {s.label}
// //               <span className="hidden text-xs font-normal text-muted-foreground lg:inline">· {s.hint}</span>
// //             </button>
// //           );
// //         })}
// //       </div>

// //       {/* Body */}
// //       <div className="min-h-0 flex-1 overflow-y-auto bg-canvas px-6 py-5">
// //         {step === 0 && (
// //           <div className="flex flex-col gap-4">
// //             <FormSection title="Account details" description="How the account appears across Harbor.">
// //               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
// //                 <Field id="aa-name" label="Account name" required error={errors.name}>
// //                   <Input id="aa-name" autoFocus value={account.name} onChange={(e) => setA('name', e.target.value)} placeholder="e.g. Northwind Holdings" {...invalid('aa-name', errors.name)} />
// //                 </Field>
// //                 <Field id="aa-company" label="Company name" required error={errors.company}>
// //                   <Input id="aa-company" value={account.company} onChange={(e) => setA('company', e.target.value)} placeholder="Registered company name" {...invalid('aa-company', errors.company)} />
// //                 </Field>
// //               </div>
// //             </FormSection>

// //             <FormSection title="Team & tags" description="Who looks after this client, and how it's grouped.">
// //               <div className="flex flex-col gap-4">
// //                 <MultiSelect
// //                   label={<>Team members<Req /></>}
// //                   placeholder="Search team members"
// //                   options={TEAM_MEMBERS}
// //                   value={account.team}
// //                   onChange={(v) => setA('team', v)}
// //                   error={errors.team}
// //                   renderOption={(o) => (
// //                     <span className="flex flex-1 items-center gap-2.5">
// //                       <Avatar text={initials(o.label)} size="sm" />
// //                       <span className="flex-1"><span className="block font-medium">{o.label}</span><span className="block text-xs text-muted-foreground">{o.meta}</span></span>
// //                     </span>
// //                   )}
// //                 />
// //                 <div>
// //                   <MultiSelect
// //                     label="Tags"
// //                     placeholder="Search or create a tag"
// //                     options={tagOptions}
// //                     value={account.tags}
// //                     onChange={(v) => setA('tags', v)}
// //                     creatable
// //                     createLabel="Create tag"
// //                     onCreate={createTag}
// //                     chipStyle={(o) => chipStyle(o.color)}
// //                     renderOption={(o) => <TagChip tag={o} />}
// //                   />
// //                   <p className="mt-1.5 text-xs text-muted-foreground">Type a new name and press <kbd className="kbd">Enter</kbd> to create a tag.</p>
// //                 </div>
// //               </div>
// //             </FormSection>
// //           </div>
// //         )}

// //         {step === 1 && (
// //           <AccountContactsStep companyName={account.company.trim() || account.name.trim()}
// //             linked={linked} setLinked={setLinked} newContacts={newContacts} setNewContacts={setNewContacts}
// //             primary={primary} setPrimary={setPrimary} errors={contactErrors} setErrors={setContactErrors} message={contactMessage} />
// //         )}
// //       </div>

// //       {/* Footer */}
// //       <div className="flex flex-none items-center justify-between gap-2 border-t bg-subtle px-6 py-3.5">
// //         {step === 0
// //           ? <Button variant="outline" onClick={onClose}>Cancel</Button>
// //           : <Button variant="outline" onClick={() => setStep(0)}><ArrowLeft />Back</Button>}
// //         <div className="flex items-center gap-3">
// //           <span className="hidden text-xs text-muted-foreground sm:inline">Step {step + 1} of {STEPS.length}</span>
// //           {step === 0
// //             ? <Button onClick={next}>Continue to contacts<ArrowRight /></Button>
// //             : <Button onClick={save}><Check />Save account</Button>}
// //         </div>
// //       </div>
// //     </Drawer>
// //   );
// // }

// import { useState } from 'react';
// import { ArrowLeft, ArrowRight, Building2, Check, CircleAlert, UserPlus } from 'lucide-react';
// import MultiSelect from '../../components/MultiSelect';
// import { Avatar, CloseButton, Drawer, initials } from '../../components/ui';
// import { Button } from '../../components/ui/button';
// import { Input } from '../../components/ui/input';
// import { Label } from '../../components/ui/label';
// // import { TEAM_MEMBERS } from '../../data/sampleData';
// import TagChip, { chipStyle } from '../../components/TagChip';
// import { cn } from 'lib/utils';
// import { useData } from '../../context/DataContext';
// import AccountContactsStep, { accessOf, emptyContact, toContactRecord, validateNewContacts } from './AccountContactsStep';
// import PortalAccessDialog from './PortalAccessDialog';
// const STEPS = [
//   { label: 'Account', hint: 'Name, company, team and tags' },
//   { label: 'Contacts', hint: 'People you will work with' },
// ];

// const Req = () => <span className="ml-0.5 text-danger-700" aria-hidden="true">*</span>;

// /** Label + control + inline error / hint. */
// function Field({ id, label, required, error, hint, className, children }) {
//   return (
//     <div className={cn('flex flex-col gap-1.5', className)}>
//       <Label htmlFor={id}>{label}{required && <Req />}</Label>
//       {children}
//       {error
//         ? <p id={`${id}-error`} className="flex items-center gap-1 text-xs text-danger-700"><CircleAlert className="size-3.5 flex-none" aria-hidden="true" />{error}</p>
//         : hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
//     </div>
//   );
// }
// const invalid = (id, error) => (error ? { 'aria-invalid': true, 'aria-describedby': `${id}-error` } : {});

// /** Card with a heading for grouping form fields. */
// function FormSection({ title, description, children, action }) {
//   return (
//     <section className="rounded-xl border bg-card shadow-card">
//       <div className="flex items-start justify-between gap-3 border-b px-5 py-3.5">
//         <div>
//           <h3 className="text-sm font-semibold">{title}</h3>
//           {description && <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>}
//         </div>
//         {action}
//       </div>
//       <div className="p-5">{children}</div>
//     </section>
//   );
// }

// /** Add account — opens as a right-side drawer, like the account view. */
// export default function AddAccountDrawer({ onClose, onSave, tags: tagOptions = [], onCreateTag }) {
//  const { teamOptions: TEAM_MEMBERS = [], contacts: allContacts = [], saveContact, pushNotification } = useData(); 
//   const [step, setStep] = useState(0);
//   const [account, setAccount] = useState({ name: '', company: '', team: [], tags: [] });
//   // Contacts step: linked = existing DataContext contact ids; newContacts = cards to create; primary = 'ex:<id>' | 'new:<key>'
//   const [linked, setLinked] = useState([]);
//   const [newContacts, setNewContacts] = useState(() => [emptyContact()]);
//   const [primary, setPrimary] = useState(() => `new:${newContacts[0]?.key}`);
//   const [contactErrors, setContactErrors] = useState({});
//   const [contactMessage, setContactMessage] = useState('');
//   const [linkedAccess, setLinkedAccess] = useState({});   // Login / Notify / Email Sync ticked on linked contacts
//   const [invite, setInvite] = useState(null);             // recipients while "Add Portal Access" is open
//   const [errors, setErrors] = useState({});

//   const setA = (k, v) => { setAccount((p) => ({ ...p, [k]: v })); setErrors((e) => ({ ...e, [k]: undefined })); };

//   const createTag = (label) => onCreateTag?.(label); // shared store creates the tag and returns its id

//   const validateAccount = () => {
//     const e = {};
//     if (!account.name.trim()) e.name = 'Enter an account name.';
//     if (!account.company.trim()) e.company = 'Enter the company name.';
//     if (!account.team.length) e.team = 'Assign at least one team member.';
//     setErrors(e);
//     return Object.keys(e).length === 0;
//   };
//   const validateContacts = () => {
//     if (!linked.length && !newContacts.length) { setContactMessage('Add at least one contact — link an existing one or add a new one.'); return false; }
//     const { errors: er, first } = validateNewContacts(newContacts);
//     setContactErrors(er);
//     setContactMessage(first);
//     return !first;
//   };

//   const next = () => { if (validateAccount()) setStep(1); };
//   /** Contacts with Login ticked (new and linked) — they get a portal invitation. */
//   const portalRecipients = () => [
//     ...linked.map((id) => allContacts.find((x) => x.id === id)).filter((c) => c && accessOf(c, linkedAccess).login && c.email)
//       .map((c) => ({ email: c.email, name: c.contactName })),
//     ...newContacts.filter((c) => c.login && c.email.trim()).map((c) => ({ email: c.email.trim(), name: [c.firstName, c.lastName].map((x) => x.trim()).filter(Boolean).join(' ') })),
//   ];
//   const save = () => {
//     if (!validateContacts()) return;
//     const recipients = portalRecipients();
//     if (recipients.length) { setInvite(recipients); return; }   // ask for a personal message first
//     finish(null);
//   };
//   /** Save the account. message: the portal invitation's personal message (null = no invitations). */
//   const finish = (message) => {
//     // 1) new contacts become real contacts (Contacts page); 2) the account lists linked + new, primary first
//     const created = newContacts.map((c) => {
//       const rec = toContactRecord({ ...c, company: c.company || account.company.trim() });
//       return { key: `new:${c.key}`, rec: { ...rec, id: saveContact(rec) } };
//     });
//     const linkedRecs = linked.map((id) => {
//       const c = allContacts.find((x) => x.id === id);
//       if (!c) return null;
//       const access = accessOf(c, linkedAccess);
//       if (linkedAccess[id]) saveContact({ ...c, ...access });    // keep the ticks on the contact itself
//       return { key: `ex:${id}`, rec: { ...c, ...access } };
//     }).filter(Boolean);
//     const all = [...linkedRecs, ...created];
//     const main = all.find((x) => x.key === primary) || all[0];
//     const contacts = [main, ...all.filter((x) => x !== main)].map(({ rec }, i) => ({
//       id: rec.id, contactId: rec.id, firstName: rec.firstName, lastName: rec.lastName, email: rec.email || '',
//       phone: rec.phones?.[0]?.number || '', primary: i === 0,
//       login: !!rec.login, notify: !!rec.notify, emailSync: !!rec.emailSync,
//     }));
//     const invited = message === null ? [] : (invite || []);
//     onSave({
//       name: account.name.trim(),
//       company: account.company.trim(),
//       email: main?.rec.email || '',
//       team: account.team.map((v) => TEAM_MEMBERS.find((m) => m.value === v)?.label).filter(Boolean),
//       tags: account.tags, // tag ids
//       contacts,
//       ...(invited.length ? { portalInvite: { emails: invited.map((r) => r.email), message } } : {}),
//     });
//     if (invited.length) pushNotification?.('team', { title: 'Portal invitations sent', body: `${invited.length} contact${invited.length === 1 ? '' : 's'} of ${account.name.trim()} invited to the client portal` });
//     setInvite(null);
//   };

//   const goTo = (i) => { if (i === 1 && step === 0) next(); else setStep(i); };
//   const title = account.name.trim() || 'New account';

//   return (
//     <Drawer onClose={onClose} label="Add account" width="max-w-[640px]">
//       {/* Header */}
//       <div className="flex flex-none items-start gap-3.5 border-b px-6 py-5">
//         {account.name.trim()
//           ? <Avatar text={initials(account.name)} size="lg" />
//           : <span className="flex size-12 flex-none items-center justify-center rounded-xl border border-brand-100 bg-brand-50 text-brand-700" aria-hidden="true"><UserPlus className="size-5" /></span>}
//         <div className="min-w-0 flex-1 pt-0.5">
//           <h2 className="truncate text-lg font-semibold tracking-tight">{title}</h2>
//           <p className="truncate text-sm text-muted-foreground">
//             {account.company.trim()
//               ? <span className="inline-flex items-center gap-1.5"><Building2 className="size-3.5" aria-hidden="true" />{account.company.trim()}</span>
//               : 'Add a client business, the team looking after it and the people you deal with.'}
//           </p>
//         </div>
//         <CloseButton onClick={onClose} />
//       </div>

//       {/* Steps */}
//       <div role="tablist" aria-label="Add account steps" className="flex flex-none gap-1 border-b px-4 sm:px-5">
//         {STEPS.map((s, i) => {
//           const done = i < step;
//           const current = step === i;
//           return (
//             <button key={s.label} type="button" role="tab" aria-selected={current} onClick={() => goTo(i)}
//               className={cn('relative flex h-12 items-center gap-2.5 px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/50',
//                 'after:absolute after:inset-x-2 after:-bottom-px after:h-0.5 after:rounded-full',
//                 current ? 'text-foreground after:bg-primary' : 'text-muted-foreground hover:text-foreground')}>
//               <span className={cn('flex size-5 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums transition-colors',
//                 done ? 'bg-success-700 text-primary-foreground' : current ? 'bg-primary text-primary-foreground' : 'border border-line-strong text-muted-foreground')}>
//                 {done ? <Check className="size-3" strokeWidth={3} aria-hidden="true" /> : i + 1}
//               </span>
//               {s.label}
//               <span className="hidden text-xs font-normal text-muted-foreground lg:inline">· {s.hint}</span>
//             </button>
//           );
//         })}
//       </div>

//       {/* Body */}
//       <div className="min-h-0 flex-1 overflow-y-auto bg-canvas px-6 py-5">
//         {step === 0 && (
//           <div className="flex flex-col gap-4">
//             <FormSection title="Account details" description="How the account appears across Harbor.">
//               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//                 <Field id="aa-name" label="Account name" required error={errors.name}>
//                   <Input id="aa-name" autoFocus value={account.name} onChange={(e) => setA('name', e.target.value)} placeholder="e.g. Northwind Holdings" {...invalid('aa-name', errors.name)} />
//                 </Field>
//                 <Field id="aa-company" label="Company name" required error={errors.company}>
//                   <Input id="aa-company" value={account.company} onChange={(e) => setA('company', e.target.value)} placeholder="Registered company name" {...invalid('aa-company', errors.company)} />
//                 </Field>
//               </div>
//             </FormSection>

//             <FormSection title="Team & tags" description="Who looks after this client, and how it's grouped.">
//               <div className="flex flex-col gap-4">
//                 <MultiSelect
//                   label={<>Team members<Req /></>}
//                   placeholder="Search team members"
//                   options={TEAM_MEMBERS}
//                   value={account.team}
//                   onChange={(v) => setA('team', v)}
//                   error={errors.team}
//                   renderOption={(o) => (
//                     <span className="flex flex-1 items-center gap-2.5">
//                       <Avatar text={initials(o.label)} size="sm" />
//                       <span className="flex-1"><span className="block font-medium">{o.label}</span><span className="block text-xs text-muted-foreground">{o.meta}</span></span>
//                     </span>
//                   )}
//                 />
//                 <div>
//                   <MultiSelect
//                     label="Tags"
//                     placeholder="Search or create a tag"
//                     options={tagOptions}
//                     value={account.tags}
//                     onChange={(v) => setA('tags', v)}
//                     creatable
//                     createLabel="Create tag"
//                     onCreate={createTag}
//                     chipStyle={(o) => chipStyle(o.color)}
//                     renderOption={(o) => <TagChip tag={o} />}
//                   />
//                   <p className="mt-1.5 text-xs text-muted-foreground">Type a new name and press <kbd className="kbd">Enter</kbd> to create a tag.</p>
//                 </div>
//               </div>
//             </FormSection>
//           </div>
//         )}

//         {step === 1 && (
//           <AccountContactsStep companyName={account.company.trim() || account.name.trim()}
//             linked={linked} setLinked={setLinked} newContacts={newContacts} setNewContacts={setNewContacts}
//             primary={primary} setPrimary={setPrimary} errors={contactErrors} setErrors={setContactErrors} message={contactMessage}
//             linkedAccess={linkedAccess} setLinkedAccess={setLinkedAccess} />
//         )}
//       </div>

//       {/* Footer */}
//       <div className="flex flex-none items-center justify-between gap-2 border-t bg-subtle px-6 py-3.5">
//         {step === 0
//           ? <Button variant="outline" onClick={onClose}>Cancel</Button>
//           : <Button variant="outline" onClick={() => setStep(0)}><ArrowLeft />Back</Button>}
//         <div className="flex items-center gap-3">
//           <span className="hidden text-xs text-muted-foreground sm:inline">Step {step + 1} of {STEPS.length}</span>
//           {step === 0
//             ? <Button onClick={next}>Continue to contacts<ArrowRight /></Button>
//             : <Button onClick={save}><Check />Save account</Button>}
//         </div>
//       </div>
//       <PortalAccessDialog open={!!invite} recipients={invite || []} onClose={() => setInvite(null)} onConfirm={(message) => finish(message)} />
//     </Drawer>
//   );
// }

import { useState } from 'react';
import { ArrowLeft, ArrowRight, Building2, Check, CircleAlert, UserPlus } from 'lucide-react';
import MultiSelect from '../../components/MultiSelect';
import { Avatar, CloseButton, Drawer, initials } from '../../components/ui';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
// import { TEAM_MEMBERS } from '../../data/sampleData';
import TagChip, { chipStyle } from '../../components/TagChip';
import { cn } from 'lib/utils';
import { useData } from '../../context/DataContext';
import AccountContactsStep, { accessOf, emptyContact, toContactRecord, validateNewContacts } from './AccountContactsStep';
import PortalAccessDialog from './PortalAccessDialog';
const STEPS = [
  { label: 'Account', hint: 'Name, company, team and tags' },
  { label: 'Contacts', hint: 'People you will work with' },
];

const Req = () => <span className="ml-0.5 text-danger-700" aria-hidden="true">*</span>;

/** Label + control + inline error / hint. */
function Field({ id, label, required, error, hint, className, children }) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <Label htmlFor={id}>{label}{required && <Req />}</Label>
      {children}
      {error
        ? <p id={`${id}-error`} className="flex items-center gap-1 text-xs text-danger-700"><CircleAlert className="size-3.5 flex-none" aria-hidden="true" />{error}</p>
        : hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}
const invalid = (id, error) => (error ? { 'aria-invalid': true, 'aria-describedby': `${id}-error` } : {});

/** Card with a heading for grouping form fields. */
function FormSection({ title, description, children, action }) {
  return (
    <section className="rounded-xl border bg-card shadow-card">
      <div className="flex items-start justify-between gap-3 border-b px-5 py-3.5">
        <div>
          <h3 className="text-sm font-semibold">{title}</h3>
          {description && <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>}
        </div>
        {action}
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

/** Add account — opens as a right-side drawer, like the account view. */
/** Fill the drawer from an existing account (edit mode). Contacts in your Contacts list become linked contacts;
 *  others (e.g. older demo contacts) become pre-filled new-contact cards, so they're saved as real contacts. */
function fromAccount(acc, teamOptions, allContacts) {
  const norm = (e) => (e || '').trim().toLowerCase();
  const entries = Array.isArray(acc.contacts) ? acc.contacts : acc.email ? [{ email: acc.email, firstName: acc.name, primary: true }] : [];
  const linked = []; const linkedAccess = {}; const newContacts = []; const hadLogin = new Set(); let primary = '';
  entries.forEach((e) => {
    const access = { login: !!e.login, notify: !!e.notify, emailSync: !!e.emailSync };
    const rec = allContacts.find((c) => (e.contactId && c.id === e.contactId) || (e.email && norm(c.email) === norm(e.email)));
    if (rec && !linked.includes(rec.id)) {
      linked.push(rec.id); linkedAccess[rec.id] = access;
      if (e.login) hadLogin.add(rec.email);
      if (e.primary) primary = `ex:${rec.id}`;
    } else if (!rec) {
      const c = emptyContact();
      const card = { ...c, firstName: e.firstName || '', lastName: e.lastName || '', email: e.email || '', ...access,
        phones: [{ ...c.phones[0], number: e.phone || '' }] };
      newContacts.push(card);
      if (e.login && e.email) hadLogin.add(e.email);
      if (e.primary) primary = `new:${card.key}`;
    }
  });
  return {
    account: { name: acc.name || '', company: acc.company || '', tags: acc.tags || [],
      team: (acc.team || []).map((name) => teamOptions.find((m) => m.label === name)?.value).filter(Boolean) },
    linked, linkedAccess, newContacts, hadLogin,
    primary: primary || (linked[0] ? `ex:${linked[0]}` : newContacts[0] ? `new:${newContacts[0].key}` : ''),
  };
}

/**
 * Add account — or edit one: pass account={…} to open it pre-filled ("Edit account" · "Save changes");
 * onSave then receives the form with the account's id.
 */
export default function AddAccountDrawer({ onClose, onSave, tags: tagOptions = [], onCreateTag, account: editing = null }) {
 const { teamOptions: TEAM_MEMBERS = [], contacts: allContacts = [], saveContact, pushNotification } = useData(); 
  const [step, setStep] = useState(0);
  const [init] = useState(() => (editing ? fromAccount(editing, TEAM_MEMBERS, allContacts) : null));
  const [account, setAccount] = useState(() => init?.account || { name: '', company: '', team: [], tags: [] });
  // Contacts step: linked = existing DataContext contact ids; newContacts = cards to create; primary = 'ex:<id>' | 'new:<key>'
  const [linked, setLinked] = useState(() => init?.linked || []);
  const [newContacts, setNewContacts] = useState(() => (init ? init.newContacts : [emptyContact()]));
  const [primary, setPrimary] = useState(() => (init ? init.primary : `new:${newContacts[0]?.key}`));
  const [contactErrors, setContactErrors] = useState({});
  const [contactMessage, setContactMessage] = useState('');
  const [linkedAccess, setLinkedAccess] = useState(() => init?.linkedAccess || {});   // Login / Notify / Email Sync ticked on linked contacts
  const [invite, setInvite] = useState(null);             // recipients while "Add Portal Access" is open
  const [errors, setErrors] = useState({});

  const setA = (k, v) => { setAccount((p) => ({ ...p, [k]: v })); setErrors((e) => ({ ...e, [k]: undefined })); };

  const createTag = (label) => onCreateTag?.(label); // shared store creates the tag and returns its id

  const validateAccount = () => {
    const e = {};
    if (!account.name.trim()) e.name = 'Enter an account name.';
    if (!account.company.trim()) e.company = 'Enter the company name.';
    if (!account.team.length) e.team = 'Assign at least one team member.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const validateContacts = () => {
    if (!linked.length && !newContacts.length) { setContactMessage('Add at least one contact — link an existing one or add a new one.'); return false; }
    const { errors: er, first } = validateNewContacts(newContacts);
    setContactErrors(er);
    setContactMessage(first);
    return !first;
  };

  const next = () => { if (validateAccount()) setStep(1); };
  /** Contacts with Login ticked (new and linked) — they get a portal invitation. */
  const portalRecipients = () => [
    ...linked.map((id) => allContacts.find((x) => x.id === id)).filter((c) => c && accessOf(c, linkedAccess).login && c.email && !init?.hadLogin.has(c.email))
      .map((c) => ({ email: c.email, name: c.contactName })),
    ...newContacts.filter((c) => c.login && c.email.trim() && !init?.hadLogin.has(c.email.trim())).map((c) => ({ email: c.email.trim(), name: [c.firstName, c.lastName].map((x) => x.trim()).filter(Boolean).join(' ') })),
  ];
  const save = () => {
    if (!validateContacts()) return;
    const recipients = portalRecipients();
    if (recipients.length) { setInvite(recipients); return; }   // ask for a personal message first
    finish(null);
  };
  /** Save the account. message: the portal invitation's personal message (null = no invitations). */
  const finish = (message) => {
    // 1) new contacts become real contacts (Contacts page); 2) the account lists linked + new, primary first
    const created = newContacts.map((c) => {
      const rec = toContactRecord({ ...c, company: c.company || account.company.trim() });
      return { key: `new:${c.key}`, rec: { ...rec, id: saveContact(rec) } };
    });
    const linkedRecs = linked.map((id) => {
      const c = allContacts.find((x) => x.id === id);
      if (!c) return null;
      const access = accessOf(c, linkedAccess);
      if (linkedAccess[id]) saveContact({ ...c, ...access });    // keep the ticks on the contact itself
      return { key: `ex:${id}`, rec: { ...c, ...access } };
    }).filter(Boolean);
    const all = [...linkedRecs, ...created];
    const main = all.find((x) => x.key === primary) || all[0];
    const contacts = [main, ...all.filter((x) => x !== main)].map(({ rec }, i) => ({
      id: rec.id, contactId: rec.id, firstName: rec.firstName, lastName: rec.lastName, email: rec.email || '',
      phone: rec.phones?.[0]?.number || '', primary: i === 0,
      login: !!rec.login, notify: !!rec.notify, emailSync: !!rec.emailSync,
    }));
    const invited = message === null ? [] : (invite || []);
    onSave({
      ...(editing ? { id: editing.id } : {}),
      name: account.name.trim(),
      company: account.company.trim(),
      email: main?.rec.email || '',
      team: account.team.map((v) => TEAM_MEMBERS.find((m) => m.value === v)?.label).filter(Boolean),
      tags: account.tags, // tag ids
      contacts,
      ...(invited.length ? { portalInvite: { emails: invited.map((r) => r.email), message } } : {}),
    });
    if (invited.length) pushNotification?.('team', { title: 'Portal invitations sent', body: `${invited.length} contact${invited.length === 1 ? '' : 's'} of ${account.name.trim()} invited to the client portal` });
    setInvite(null);
  };

  const goTo = (i) => { if (i === 1 && step === 0) next(); else setStep(i); };
  const title = account.name.trim() || (editing ? 'Edit account' : 'New account');

  return (
    <Drawer onClose={onClose} label={editing ? 'Edit account' : 'Add account'} width="max-w-[640px]">
      {/* Header */}
      <div className="flex flex-none items-start gap-3.5 border-b px-6 py-5">
        {account.name.trim()
          ? <Avatar text={initials(account.name)} size="lg" />
          : <span className="flex size-12 flex-none items-center justify-center rounded-xl border border-brand-100 bg-brand-50 text-brand-700" aria-hidden="true"><UserPlus className="size-5" /></span>}
        <div className="min-w-0 flex-1 pt-0.5">
          <h2 className="truncate text-lg font-semibold tracking-tight">{title}</h2>
          <p className="truncate text-sm text-muted-foreground">
            {account.company.trim()
              ? <span className="inline-flex items-center gap-1.5"><Building2 className="size-3.5" aria-hidden="true" />{account.company.trim()}</span>
              : 'Add a client business, the team looking after it and the people you deal with.'}
          </p>
        </div>
        <CloseButton onClick={onClose} />
      </div>

      {/* Steps */}
      <div role="tablist" aria-label="Add account steps" className="flex flex-none gap-1 border-b px-4 sm:px-5">
        {STEPS.map((s, i) => {
          const done = i < step;
          const current = step === i;
          return (
            <button key={s.label} type="button" role="tab" aria-selected={current} onClick={() => goTo(i)}
              className={cn('relative flex h-12 items-center gap-2.5 px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/50',
                'after:absolute after:inset-x-2 after:-bottom-px after:h-0.5 after:rounded-full',
                current ? 'text-foreground after:bg-primary' : 'text-muted-foreground hover:text-foreground')}>
              <span className={cn('flex size-5 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums transition-colors',
                done ? 'bg-success-700 text-primary-foreground' : current ? 'bg-primary text-primary-foreground' : 'border border-line-strong text-muted-foreground')}>
                {done ? <Check className="size-3" strokeWidth={3} aria-hidden="true" /> : i + 1}
              </span>
              {s.label}
              <span className="hidden text-xs font-normal text-muted-foreground lg:inline">· {s.hint}</span>
            </button>
          );
        })}
      </div>

      {/* Body */}
      <div className="min-h-0 flex-1 overflow-y-auto bg-canvas px-6 py-5">
        {step === 0 && (
          <div className="flex flex-col gap-4">
            <FormSection title="Account details" description="How the account appears across Harbor.">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field id="aa-name" label="Account name" required error={errors.name}>
                  <Input id="aa-name" autoFocus value={account.name} onChange={(e) => setA('name', e.target.value)} placeholder="e.g. Northwind Holdings" {...invalid('aa-name', errors.name)} />
                </Field>
                <Field id="aa-company" label="Company name" required error={errors.company}>
                  <Input id="aa-company" value={account.company} onChange={(e) => setA('company', e.target.value)} placeholder="Registered company name" {...invalid('aa-company', errors.company)} />
                </Field>
              </div>
            </FormSection>

            <FormSection title="Team & tags" description="Who looks after this client, and how it's grouped.">
              <div className="flex flex-col gap-4">
                <MultiSelect
                  label={<>Team members<Req /></>}
                  placeholder="Search team members"
                  options={TEAM_MEMBERS}
                  value={account.team}
                  onChange={(v) => setA('team', v)}
                  error={errors.team}
                  renderOption={(o) => (
                    <span className="flex flex-1 items-center gap-2.5">
                      <Avatar text={initials(o.label)} size="sm" />
                      <span className="flex-1"><span className="block font-medium">{o.label}</span><span className="block text-xs text-muted-foreground">{o.meta}</span></span>
                    </span>
                  )}
                />
                <div>
                  <MultiSelect
                    label="Tags"
                    placeholder="Search or create a tag"
                    options={tagOptions}
                    value={account.tags}
                    onChange={(v) => setA('tags', v)}
                    creatable
                    createLabel="Create tag"
                    onCreate={createTag}
                    chipStyle={(o) => chipStyle(o.color)}
                    renderOption={(o) => <TagChip tag={o} />}
                  />
                  <p className="mt-1.5 text-xs text-muted-foreground">Type a new name and press <kbd className="kbd">Enter</kbd> to create a tag.</p>
                </div>
              </div>
            </FormSection>
          </div>
        )}

        {step === 1 && (
          <AccountContactsStep companyName={account.company.trim() || account.name.trim()}
            linked={linked} setLinked={setLinked} newContacts={newContacts} setNewContacts={setNewContacts}
            primary={primary} setPrimary={setPrimary} errors={contactErrors} setErrors={setContactErrors} message={contactMessage}
            linkedAccess={linkedAccess} setLinkedAccess={setLinkedAccess} />
        )}
      </div>

      {/* Footer */}
      <div className="flex flex-none items-center justify-between gap-2 border-t bg-subtle px-6 py-3.5">
        {step === 0
          ? <Button variant="outline" onClick={onClose}>Cancel</Button>
          : <Button variant="outline" onClick={() => setStep(0)}><ArrowLeft />Back</Button>}
        <div className="flex items-center gap-3">
          <span className="hidden text-xs text-muted-foreground sm:inline">Step {step + 1} of {STEPS.length}</span>
          {step === 0
            ? <Button onClick={next}>Continue to contacts<ArrowRight /></Button>
            : <Button onClick={save}><Check />{editing ? 'Save changes' : 'Save account'}</Button>}
        </div>
      </div>
      <PortalAccessDialog open={!!invite} recipients={invite || []} onClose={() => setInvite(null)} onConfirm={(message) => finish(message)} />
    </Drawer>
  );
}