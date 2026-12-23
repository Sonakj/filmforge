import { useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, ArrowRight, Check, Copy, Loader2, Mail, Phone, User } from 'lucide-react';
import Reveal, { MaskLines } from './Reveal';
import { site } from '../config/site';
import { formOptions } from '../data/content';
import './Enquiry.css';

const empty = { name: '', company: '', email: '', phone: '', industry: '', videoType: '', description: '', budget: '', website: '' };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.';
  if (!v.email.trim()) e.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Please enter a valid email address (e.g. name@company.com).';
  if (v.phone.trim()) {
    const digits = v.phone.replace(/\D/g, '');
    if (!/^[+\d][\d\s()\-.]*$/.test(v.phone.trim()) || digits.length < 7 || digits.length > 15) e.phone = 'Please enter a valid phone number (digits only, country code optional).';
  }
  if (!v.industry) e.industry = 'Please choose your industry.';
  if (!v.videoType) e.videoType = 'Please choose the type of video you need.';
  if (v.description.trim().length < 20) e.description = 'Tell us a little more about your project (at least 20 characters).';
  return e;
}

function Field({ id, label, error, required, optional, children, hint, className = '' }) {
  return (
    <div className={`field ${error ? 'has-error' : ''} ${className}`}>
      <label htmlFor={id}>
        {label}{required && <span className="field__req" aria-hidden="true"> *</span>}
        {optional && <span className="field__opt"> (optional)</span>}
      </label>
      {children}
      {hint && !error && <span className="field__hint" id={`${id}-hint`}>{hint}</span>}
      {error && <span className="field__error" id={`${id}-err`} role="alert">{error}</span>}
    </div>
  );
}

export default function Enquiry() {
  const uid = useId();
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error | not-connected
  const [copied, setCopied] = useState(false);
  const formRef = useRef(null);
  const connected = Boolean(site.enquiry.endpoint);
  const { contact } = site;

  const set = (k) => (e) => {
    const next = { ...values, [k]: e.target.value };
    setValues(next);
    if (touched[k]) setErrors(validate(next));
    if (status !== 'idle' && status !== 'sending') setStatus('idle');
  };
  const blur = (k) => () => { setTouched((t) => ({ ...t, [k]: true })); setErrors(validate(values)); };
  const a11y = (k, hint) => ({
    id: `${uid}-${k}`, name: k, value: values[k], onChange: set(k), onBlur: blur(k),
    'aria-invalid': errors[k] ? 'true' : undefined,
    'aria-describedby': errors[k] ? `${uid}-${k}-err` : hint ? `${uid}-${k}-hint` : undefined,
  });

  const summary = () => [
    'PROJECT ENQUIRY — FILMFORGE', '',
    `Name: ${values.name}`, `Company: ${values.company || '—'}`, `Email: ${values.email}`, `Phone: ${values.phone || '—'}`,
    `Industry: ${values.industry}`, `Video type: ${values.videoType}`, `Budget: ${values.budget || '—'}`, '',
    'Project description:', values.description,
  ].join('\n');

  const submit = async (e) => {
    e.preventDefault();
    if (values.website) return; // honeypot: silently ignore bots
    const errs = validate(values);
    setErrors(errs);
    setTouched(Object.fromEntries(Object.keys(empty).map((k) => [k, true])));
    if (Object.keys(errs).length) {
      const first = formRef.current.querySelector(`[name="${Object.keys(errs)[0]}"]`);
      first?.focus();
      return;
    }
    if (!connected) { setStatus('not-connected'); return; }

    setStatus('sending');
    try {
      const { website, ...payload } = values;
      const res = await fetch(site.enquiry.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...site.enquiry.headers },
        body: JSON.stringify({ ...payload, _subject: `New project enquiry — ${values.name}`, source: 'filmforge-website' }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('sent');
      setValues(empty); setTouched({}); setErrors({});
    } catch {
      setStatus('error');
    }
  };

  const copy = async () => {
    try { await navigator.clipboard.writeText(summary()); setCopied(true); setTimeout(() => setCopied(false), 2500); }
    catch { setCopied(false); }
  };

  return (
    <section id="contact" className="section enquiry" aria-labelledby="enq-title">
      <div className="wrap enquiry__grid">
        <div className="enquiry__side">
          <Reveal as="p" className="slate"><b>SC.10</b> PROJECT ENQUIRY</Reveal>
          <MaskLines id="enq-title" className="h2" lines={[<span className="metal">Have a project</span>, <span className="heat">in mind?</span>]} />
          <Reveal as="p" className="lede enquiry__lede">
            Tell us about your brand, your audience and what you want the film to achieve. We'll come back with ideas,
            an approach and next steps.
          </Reveal>

          <Reveal className="contact-card">
            <span className="contact-card__label mono">Direct contact</span>
            <span className="contact-card__row"><User size={18} aria-hidden="true" />
              <span><strong>{contact.person}</strong>{contact.role && <em>{contact.role}</em>}</span>
            </span>
            {contact.phone && (
              <a className="contact-card__row" href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}><Phone size={18} aria-hidden="true" />{contact.phone}</a>
            )}
            {contact.email && (
              <a className="contact-card__row" href={`mailto:${contact.email}`}><Mail size={18} aria-hidden="true" />{contact.email}</a>
            )}
            {contact.location && <span className="contact-card__row contact-card__loc">{contact.location}</span>}
            {!contact.phone && !contact.email && (
              <span className="contact-card__pending">Phone and email details will be published here soon.</span>
            )}
          </Reveal>
        </div>

        <Reveal className="enquiry__form-wrap">
          {!connected && (
            <p className="enquiry__banner" role="note">
              <AlertTriangle size={16} aria-hidden="true" />
              Online submission is not connected yet — the form checks your details but cannot send them.
            </p>
          )}
          <form ref={formRef} className="enquiry__form" onSubmit={submit} noValidate>
            <Field id={`${uid}-name`} label="Full Name" required error={touched.name && errors.name}>
              <input type="text" autoComplete="name" required {...a11y('name')} />
            </Field>
            <Field id={`${uid}-company`} label="Company Name" optional>
              <input type="text" autoComplete="organization" {...a11y('company')} />
            </Field>
            <Field id={`${uid}-email`} label="Email Address" required error={touched.email && errors.email}>
              <input type="email" autoComplete="email" inputMode="email" required {...a11y('email')} />
            </Field>
            <Field id={`${uid}-phone`} label="Phone Number" optional error={touched.phone && errors.phone}>
              <input type="tel" autoComplete="tel" inputMode="tel" {...a11y('phone')} />
            </Field>
            <Field id={`${uid}-industry`} label="Industry" required error={touched.industry && errors.industry}>
              <select required {...a11y('industry')}>
                <option value="" disabled>Select your industry</option>
                {formOptions.industries.map((o) => <option key={o}>{o}</option>)}
              </select>
            </Field>
            <Field id={`${uid}-videoType`} label="Type of Video Required" required error={touched.videoType && errors.videoType}>
              <select required {...a11y('videoType')}>
                <option value="" disabled>Select a video type</option>
                {formOptions.videoTypes.map((o) => <option key={o}>{o}</option>)}
              </select>
            </Field>
            <Field id={`${uid}-description`} label="Project Description" required className="field--full"
              error={touched.description && errors.description} hint="Goals, audience, timeline, where the video will be used.">
              <textarea rows={5} required {...a11y('description', true)} />
            </Field>
            <Field id={`${uid}-budget`} label="Estimated Budget" optional className="field--full">
              <select {...a11y('budget')}>
                <option value="">Select a range</option>
                {formOptions.budgets.map((o) => <option key={o}>{o}</option>)}
              </select>
            </Field>
            {/* Honeypot — hidden from people, catches bots */}
            <div className="hp" aria-hidden="true">
              <label htmlFor={`${uid}-website`}>Website</label>
              <input id={`${uid}-website`} name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
            </div>

            <div className="enquiry__actions field--full">
              <button type="submit" className="btn btn--primary enquiry__submit" disabled={status === 'sending'}>
                {status === 'sending' ? <><Loader2 size={16} className="spin" /> Sending…</> : <>Send project enquiry <ArrowRight size={16} /></>}
              </button>
              <span className="enquiry__fine">Fields marked * are required.</span>
            </div>
          </form>

          <div aria-live="polite" className="enquiry__status-wrap">
            <AnimatePresence>
              {status === 'not-connected' && (
                <motion.div className="enquiry__status is-warn" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <AlertTriangle size={20} aria-hidden="true" />
                  <div>
                    <strong>Your enquiry has not been sent.</strong>
                    <p>
                      Online enquiry submission isn't connected yet. Your details are complete and still in the form.
                      {contact.phone || contact.email
                        ? ` Please contact ${contact.person} directly using the details on this page.`
                        : ` Direct contact details for ${contact.person} will be added shortly.`}
                      {' '}You can copy your enquiry to send it yourself.
                    </p>
                    <button type="button" className="enquiry__copy" onClick={copy}>
                      {copied ? <><Check size={14} /> Copied</> : <><Copy size={14} /> Copy enquiry text</>}
                    </button>
                  </div>
                </motion.div>
              )}
              {status === 'sent' && (
                <motion.div className="enquiry__status is-ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <Check size={20} aria-hidden="true" />
                  <div><strong>Enquiry sent.</strong><p>Thank you — the FILMFORGE team has received your project details.</p></div>
                </motion.div>
              )}
              {status === 'error' && (
                <motion.div className="enquiry__status is-err" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <AlertTriangle size={20} aria-hidden="true" />
                  <div>
                    <strong>We couldn't send your enquiry.</strong>
                    <p>Something went wrong on our side. Your details are still in the form — please try again in a moment.</p>
                    <button type="button" className="enquiry__copy" onClick={copy}>
                      {copied ? <><Check size={14} /> Copied</> : <><Copy size={14} /> Copy enquiry text</>}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
