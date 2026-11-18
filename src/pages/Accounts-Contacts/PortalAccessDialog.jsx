import { useState } from 'react';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';

/**
 * "Add Portal Access" (shadcn Dialog) — shown when saving an account where contacts have Login.
 * recipients: [{ email, name }] · onConfirm(message) · onClose()
 */
export default function PortalAccessDialog({ open, recipients = [], onConfirm, onClose, busy = false }) {
  const [message, setMessage] = useState('');
  const close = () => { setMessage(''); onClose(); };
  return (
    <Dialog open={open} onOpenChange={(o) => !o && close()}>
      <DialogContent className="max-w-lg gap-0 p-0" style={{ fontFamily: 'var(--font-family)' }}>
        <DialogHeader className="space-y-1 border-b bg-muted/20 px-6 py-5 text-left">
          <DialogTitle className="text-base font-semibold tracking-tight">Add Portal Access</DialogTitle>
          <DialogDescription className="text-xs">Send portal invitation access to selected contacts.</DialogDescription>
        </DialogHeader>

        <div className="space-y-5 px-6 py-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">Recipients</Label>
              <Badge variant="secondary" className="rounded-full">{recipients.length} Selected</Badge>
            </div>
            <ul aria-label="Recipients" className="max-h-40 space-y-2 overflow-y-auto rounded-lg border bg-muted/20 p-3">
              {recipients.map((r) => (
                <li key={r.email} className="flex items-center gap-2 rounded-md border bg-background px-3 py-2 text-sm">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <span className="truncate">{r.email}</span>
                  {r.name && <span className="ml-auto truncate text-xs text-muted-foreground">{r.name}</span>}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <Label htmlFor="portal-message" className="text-sm font-medium">Personal Message</Label>
            <Textarea id="portal-message" autoFocus rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className="resize-none"
              placeholder="Write a personalized message that will be sent along with the portal invitation..." aria-describedby="portal-message-count" />
            <p id="portal-message-count" className="text-right text-[11px] text-muted-foreground">{message.length} characters</p>
          </div>
        </div>

        <DialogFooter className="border-t bg-muted/10 px-6 py-4">
          <Button variant="ghost" size="sm" onClick={close}>Cancel</Button>
          <Button size="sm" disabled={busy} onClick={() => onConfirm(message.trim())}>Send Invitation</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}