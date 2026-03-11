'use client';

import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  subscribed: boolean;
};

const initialFormState: FormState = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  message: '',
  subscribed: false,
};

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          'expired-callback': () => void;
          'error-callback': () => void;
          theme?: 'light' | 'dark' | 'auto';
        }
      ) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

export default function CTA() {
  const turnstileRef = useRef<HTMLDivElement | null>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const [formData, setFormData] = useState<FormState>(initialFormState);
  const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error'; message: string }>({
    type: 'idle',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [captchaToken, setCaptchaToken] = useState('');
  const [turnstileLoaded, setTurnstileLoaded] = useState(false);
  const [widgetId, setWidgetId] = useState<string | null>(null);

  useEffect(() => {
    if (!turnstileLoaded || !siteKey || !turnstileRef.current || !window.turnstile || widgetId) {
      return;
    }

    const id = window.turnstile.render(turnstileRef.current, {
      sitekey: siteKey,
      callback: (token: string) => {
        setCaptchaToken(token);
        setStatus((prev) => (prev.type === 'error' && prev.message.includes('Captcha') ? { type: 'idle', message: '' } : prev));
      },
      'expired-callback': () => setCaptchaToken(''),
      'error-callback': () => setCaptchaToken(''),
      theme: 'light',
    });

    setWidgetId(id);
  }, [siteKey, turnstileLoaded, widgetId]);

  const handleChange = (field: keyof FormState, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!captchaToken) {
      setStatus({ type: 'error', message: 'Please complete the captcha before submitting.' });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...formData, captchaToken }),
      });

      const result = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok) {
        throw new Error(result.error || 'Unable to send your enquiry.');
      }

      setFormData(initialFormState);
      setCaptchaToken('');
      if (widgetId && window.turnstile) {
        window.turnstile.reset(widgetId);
      }
      setStatus({
        type: 'success',
        message: 'Your enquiry has been sent successfully. We will get back to you shortly.',
      });
    } catch (error) {
      setStatus({
        type: 'error',
        message: error instanceof Error ? error.message : 'Unable to send your enquiry.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-36 px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onLoad={() => setTurnstileLoaded(true)}
      />
      <div className="container-shell">
        <div className="mb-12 text-center">
          <p className="section-label mb-4">Get In Touch</p>
          <h2 className="section-title">Let's Work As One</h2>
          <p className="section-body mx-auto mt-5 max-w-2xl">
            Whether you are in the diaspora seeking trusted partners, or a landowner ready to build, KSMC is ready to collaborate.
          </p>
        </div>

        <div className="ring-card p-7 sm:p-9 lg:p-12">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <input
                type="text"
                placeholder="First Name"
                value={formData.firstName}
                onChange={(event) => handleChange('firstName', event.target.value)}
                className="w-full rounded-2xl border border-[#0f1f3d]/15 bg-white/85 px-4 py-3.5 text-sm text-[#0f1f3d] outline-none transition focus:border-[#c9a44b]"
                required
              />
              <input
                type="text"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={(event) => handleChange('lastName', event.target.value)}
                className="w-full rounded-2xl border border-[#0f1f3d]/15 bg-white/85 px-4 py-3.5 text-sm text-[#0f1f3d] outline-none transition focus:border-[#c9a44b]"
                required
              />
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(event) => handleChange('email', event.target.value)}
                className="w-full rounded-2xl border border-[#0f1f3d]/15 bg-white/85 px-4 py-3.5 text-sm text-[#0f1f3d] outline-none transition focus:border-[#c9a44b]"
                required
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(event) => handleChange('phone', event.target.value)}
                className="w-full rounded-2xl border border-[#0f1f3d]/15 bg-white/85 px-4 py-3.5 text-sm text-[#0f1f3d] outline-none transition focus:border-[#c9a44b]"
              />
            </div>

            <textarea
              rows={5}
              placeholder="Your Message"
              value={formData.message}
              onChange={(event) => handleChange('message', event.target.value)}
              className="w-full rounded-2xl border border-[#0f1f3d]/15 bg-white/85 px-4 py-3.5 text-sm text-[#0f1f3d] outline-none transition focus:border-[#c9a44b]"
              required
            />

            <label className="flex items-start gap-3 text-sm text-[#53607a]">
              <input
                type="checkbox"
                checked={formData.subscribed}
                onChange={(event) => handleChange('subscribed', event.target.checked)}
                className="mt-1 h-4 w-4 accent-[#c9a44b]"
              />
              I agree to receive property updates from KSMC Properties.
            </label>

            {siteKey ? (
              <div className="rounded-2xl border border-[#0f1f3d]/10 bg-white/70 p-3">
                <div ref={turnstileRef} />
              </div>
            ) : (
              <p className="rounded-2xl bg-[#fff2f0] px-4 py-3 text-sm text-[#a33b30]">
                Captcha is not configured yet. Add `NEXT_PUBLIC_TURNSTILE_SITE_KEY` in Vercel to enable the form.
              </p>
            )}

            {status.type !== 'idle' && (
              <p
                className={`rounded-2xl px-4 py-3 text-sm ${
                  status.type === 'success'
                    ? 'bg-[#edf8ef] text-[#22663a]'
                    : 'bg-[#fff2f0] text-[#a33b30]'
                }`}
              >
                {status.message}
              </p>
            )}

            <button type="submit" className="button-primary w-full sm:w-auto" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Submit Enquiry'}
            </button>
          </form>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="ring-card p-6 text-center">
            <p className="section-label mb-2">Email</p>
            <a href="mailto:info@ksmc-group.com" className="text-lg font-semibold text-[#0f1f3d] hover:text-[#c9a44b]">
              info@ksmc-group.com
            </a>
          </div>
          <div className="ring-card p-6 text-center">
            <p className="section-label mb-2">Phone</p>
            <a href="tel:+2348065281411" className="block text-base font-semibold text-[#0f1f3d] hover:text-[#c9a44b]">
              +234 806 528 1411 (NG)
            </a>
            <a href="tel:+27787828630" className="mt-1 block text-base font-semibold text-[#0f1f3d] hover:text-[#c9a44b]">
              +27 78 782 8630 (SA)
            </a>
          </div>
          <div className="ring-card p-6 text-center">
            <p className="section-label mb-2">Locations</p>
            <p className="text-base font-semibold text-[#0f1f3d]">Abuja • Enugu • Cape Town • Johannesburg</p>
          </div>
        </div>
      </div>
    </section>
  );
}
