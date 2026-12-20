import { useState } from 'react';

interface FormData   { name: string; email: string; message: string; }
interface FormErrors { name: string; email: string; message: string; }

function FormInput({
  type = 'text', id, name, value, onChange, placeholder, required, error, multiline, rows,
}: {
  type?: string; id: string; name: string; value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  placeholder: string; required?: boolean; error?: string; multiline?: boolean; rows?: number;
}) {
  const [focused, setFocused] = useState(false);
  const style: React.CSSProperties = {
    width: '100%', padding: '12px 16px', borderRadius: '10px', outline: 'none',
    background: 'var(--bg-hover)',
    border: `1.5px solid ${focused ? 'var(--accent)' : 'var(--border)'}`,
    boxShadow: focused ? '0 0 0 3px var(--accent-bg)' : 'none',
    color: 'var(--text)', fontSize: '0.9rem',
    transition: 'border-color 0.2s, box-shadow 0.2s, background 0.25s',
    fontFamily: 'Inter, sans-serif',
    resize: multiline ? 'vertical' : undefined,
  };
  const shared = { id, name, value, onChange, placeholder, required,
    onFocus: () => setFocused(true), onBlur: () => setFocused(false), style };
  return (
    <div>
      {multiline ? <textarea {...shared as any} rows={rows ?? 5} /> : <input {...shared as any} type={type} />}
      {error && <p className="text-xs mt-1" style={{ color: '#ef4444' }}>{error}</p>}
    </div>
  );
}

const Contact = () => {
  const [form, setForm]       = useState<FormData>({ name: '', email: '', message: '' });
  const [errors, setErrors]   = useState<FormErrors>({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [err, setErr]         = useState('');

  const validate = (): boolean => {
    const e: FormErrors = { name: '', email: '', message: '' };
    let ok = true;
    if (!form.name.trim())  { e.name    = 'Name is required';    ok = false; }
    if (!form.email.trim()) { e.email   = 'Email is required';   ok = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { e.email = 'Invalid email'; ok = false; }
    if (!form.message.trim()) { e.message = 'Message is required'; ok = false; }
    setErrors(e);
    return ok;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSending(true); setSuccess(false); setErr('');
    try {
      await new Promise(r => setTimeout(r, 1100));
      setSuccess(true);
      setForm({ name: '', email: '', message: '' });
    } catch { setErr('Failed to send. Please try again.'); }
    finally   { setSending(false); }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
    if (errors[name as keyof FormErrors]) setErrors(p => ({ ...p, [name]: '' }));
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24"
      style={{ background: 'var(--bg-alt)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">

        <div className="text-center mb-12 sm:mb-16" data-sr>
          <span className="section-label">Get In Touch</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-3" style={{ color: 'var(--text)' }}>
            Let's Build Something Together
          </h2>
          <p className="text-base max-w-2xl mx-auto" style={{ color: 'var(--text-muted)' }}>
            Have a project in mind or want to explore opportunities? Drop a message and
            I'll get back to you within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8" data-sr>

          {/* Form */}
          <div className="lg:col-span-3 card p-6 sm:p-8">
            <h3 className="font-display font-bold text-lg mb-6 flex items-center gap-2" style={{ color: 'var(--text)' }}>
              <i className="fas fa-envelope text-sm" style={{ color: 'var(--accent)' }} />
              Send a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2" style={{ color: 'var(--text-muted)' }}>Your Name</label>
                <FormInput id="name" name="name" value={form.name} onChange={handleChange} placeholder="Your full name" required error={errors.name} />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2" style={{ color: 'var(--text-muted)' }}>Email Address</label>
                <FormInput id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="hello@example.com" required error={errors.email} />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2" style={{ color: 'var(--text-muted)' }}>Message</label>
                <FormInput id="message" name="message" value={form.message} onChange={handleChange} placeholder="Tell me about your project..." required error={errors.message} multiline rows={5} />
              </div>

              <button type="submit" disabled={sending}
                className="w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                style={{ background: 'var(--accent)', color: '#fff', border: 'none', cursor: 'pointer' }}
                onMouseEnter={e => { if (!sending) (e.currentTarget as HTMLButtonElement).style.background = 'var(--accent-hover)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--accent)'; }}>
                {sending ? (
                  <><div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" /> Sending…</>
                ) : (
                  <><i className="fas fa-paper-plane" /> Send Message</>
                )}
              </button>

              {success && <p className="text-center text-sm font-medium" style={{ color: 'var(--accent)' }}>✓ Message sent successfully!</p>}
              {err     && <p className="text-center text-sm" style={{ color: '#ef4444' }}>{err}</p>}
            </form>
          </div>

          {/* Info panel */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <div className="card p-6">
              <h3 className="font-display font-bold text-base mb-5" style={{ color: 'var(--text)' }}>Contact Info</h3>
              <div className="space-y-3">
                {[
                  { icon: 'fas fa-envelope', text: 'sathish.stack@gmail.com', href: 'mailto:sathish.stack@gmail.com', color: 'var(--accent)' },
                  { icon: 'fas fa-phone',    text: '+91 70104 05953',          href: 'tel:+917010405953',             color: 'var(--accent)' },
                  { icon: 'fas fa-map-marker-alt', text: 'Puducherry, India',  href: undefined,                       color: 'var(--accent)'  },
                ].map(({ icon, text, href, color }) => {
                  const inner = (
                    <div className="flex items-center gap-3 text-sm" style={{ color: 'var(--text-muted)' }}>
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: `${color}10`, border: `1px solid ${color}25` }}>
                        <i className={`${icon} text-xs`} style={{ color }} />
                      </div>
                      {text}
                    </div>
                  );
                  return href ? (
                    <a key={text} href={href} className="hover:opacity-75 transition-opacity">{inner}</a>
                  ) : <div key={text}>{inner}</div>;
                })}
              </div>
            </div>

            <div className="card p-6">
              <h3 className="font-display font-bold text-base mb-5" style={{ color: 'var(--text)' }}>Connect</h3>
              <div className="space-y-3">
                {[
                  { icon: 'fab fa-github',   href: 'https://github.com/angularsathish',                   label: 'github.com/angularsathish',     color: 'var(--text-muted)' },
                  { icon: 'fab fa-linkedin', href: 'https://www.linkedin.com/in/sathish-kumar-184aa962/', label: 'linkedin.com/in/sathish-kumar',  color: '#0d9488'           },
                ].map(s => (
                  <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all"
                    style={{ background: 'var(--bg-hover)', border: '1px solid var(--border)' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--accent-border)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--border)'; }}>
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${s.color}12`, border: `1px solid ${s.color}25` }}>
                      <i className={`${s.icon} text-sm`} style={{ color: s.color }} />
                    </div>
                    <span className="text-sm font-medium truncate" style={{ color: 'var(--text-muted)' }}>{s.label}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-2xl p-5 flex items-center gap-4"
              style={{ background: 'var(--accent-bg)', border: '1px solid var(--accent-border)' }}>
              <div className="relative flex-shrink-0">
                <div className="w-3 h-3 rounded-full" style={{ background: 'var(--accent)' }} />
                <div className="absolute inset-0 w-3 h-3 rounded-full pulse-dot" style={{ background: 'var(--accent)' }} />
              </div>
              <div>
                <div className="text-sm font-bold" style={{ color: 'var(--accent)' }}>Open to Opportunities</div>
                <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>Available · ₹625/hr</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
