import { useState, type FormEvent } from 'react';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import './ContactForm.css';

type Field = 'name' | 'email' | 'message';
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const empty: Values = { name: '', email: '', message: '' };

export function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = 'Please add your name.';
  if (!/^\S+@\S+\.\S+$/.test(values.email.trim()))
    errors.email = 'Enter a valid email address.';
  if (values.message.trim().length < 10)
    errors.message = 'A few more words, please (10+ characters).';
  return errors;
}

/**
 * Contact form with inline validation.
 * TODO: this is a demo. It only simulates sending. Connect a static-friendly
 * form service (for example Formspree or Web3Forms) in `send` below.
 */
export function ContactForm({ note }: { note: string }) {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<Values | null>(null);

  const update = (field: Field) => (value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched) setErrors(validate(next));
  };

  const send = () => new Promise((resolve) => setTimeout(resolve, 900));

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setTouched(true);
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setSending(true);
    await send();
    setSending(false);
    setSent(values);
  };

  const reset = () => {
    setValues(empty);
    setErrors({});
    setTouched(false);
    setSent(null);
  };

  if (sent) {
    const firstName = sent.name.trim().split(/\s+/)[0];
    return (
      <div className="contact-sent" role="status">
        <span className="contact-sent-icon">
          <Icon name="check" size={26} />
        </span>
        <h3>Thanks, {firstName}!</h3>
        <p>Your message is on its way. I&apos;ll reply to {sent.email} soon.</p>
        <Button variant="ghost" onClick={reset}>
          Send another
        </Button>
      </div>
    );
  }

  const input = (field: Field) => ({
    id: `contact-${field}`,
    name: field,
    value: values[field],
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `contact-${field}-error` : undefined
  });

  const error = (field: Field) =>
    errors[field] && (
      <span id={`contact-${field}-error`} className="field-error">
        {errors[field]}
      </span>
    );

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="contact-form-row">
        <label className="field">
          Name
          <input
            {...input('name')}
            className="input"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            onChange={(e) => update('name')(e.target.value)}
          />
          {error('name')}
        </label>
        <label className="field">
          Email
          <input
            {...input('email')}
            className="input"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            onChange={(e) => update('email')(e.target.value)}
          />
          {error('email')}
        </label>
      </div>
      <label className="field">
        Message
        <textarea
          {...input('message')}
          className="input"
          rows={5}
          placeholder="What's on your mind?"
          onChange={(e) => update('message')(e.target.value)}
        />
        {error('message')}
      </label>
      <div className="contact-form-actions">
        <Button type="submit" disabled={sending}>
          {sending ? 'Sending…' : 'Send message'}
        </Button>
        <span className="contact-form-note">{note}</span>
      </div>
    </form>
  );
}
