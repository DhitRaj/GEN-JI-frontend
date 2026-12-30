'use client';

import { useState } from 'react';
import axios from 'axios';
import { API_BASE_URL, extractApiError } from '../../lib/api';
import { trackEvent } from '../VercelTelemetry';

type ClientFormData = {
  name: string;
  email: string;
  phone: string;
  requirement: string;
};

export default function ClientForm() {
  const [formData, setFormData] = useState<ClientFormData>({
    name: '',
    email: '',
    phone: '',
    requirement: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    try {
      await axios.post(`${API_BASE_URL}/api/clients/submit`, {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        requirement: formData.requirement.trim(),
      });
      trackEvent('Project Brief Submitted', { source: 'contact_page' });
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', requirement: '' });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setErrorMessage(
        extractApiError(
          err,
          'Could not reach server. Please email admin@gen-ji.me or message us on WhatsApp.'
        )
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <aside className="rounded-[14px] bg-[#f1f0ed] p-6 lg:col-span-4">
        <p className="editorial-eyebrow">Why clients choose us</p>
        <h3 className="font-display mt-3 text-2xl font-medium tracking-[-0.03em] text-[#121211]">
          A smoother path from idea to delivery.
        </h3>
        <ul className="mt-5 space-y-3 text-sm text-[#484744]">
          <li>
            <span className="mr-1.5 font-bold text-[#f36a21]">↗</span>
            Clear communication and weekly project updates.
          </li>
          <li>
            <span className="mr-1.5 font-bold text-[#f36a21]">↗</span>
            Modern architecture designed for scale and speed.
          </li>
          <li>
            <span className="mr-1.5 font-bold text-[#f36a21]">↗</span>
            Security-first delivery with production-ready standards.
          </li>
        </ul>
        <div className="mt-6 rounded-[10px] border border-[#dcd9d3] bg-white p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#121211]">
            Average first response: under 24 hours
          </p>
        </div>
      </aside>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-[14px] bg-[#121211] p-6 text-white lg:col-span-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="editorial-eyebrow !text-[#bcbab6]">Project brief</p>
            <h3 className="font-display mt-1.5 text-2xl font-medium text-white">
              Tell us what you want to build.
            </h3>
          </div>
          <span className="rounded-full border border-[#444] px-3 py-1 text-xs font-semibold text-[#bcbab6]">
            Fast response, clear estimate
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#bcbab6]">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              minLength={2}
              maxLength={80}
              className="w-full rounded-[7px] border border-[#555] bg-[#232321] px-4 py-3 text-sm text-white placeholder:text-[#8c8a85]"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#bcbab6]">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full rounded-[7px] border border-[#555] bg-[#232321] px-4 py-3 text-sm text-white placeholder:text-[#8c8a85]"
              placeholder="you@company.com"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#bcbab6]">
            Phone (optional)
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full rounded-[7px] border border-[#555] bg-[#232321] px-4 py-3 text-sm text-white placeholder:text-[#8c8a85]"
            placeholder="Your phone number"
          />
        </div>

        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#bcbab6]">
            Project requirement
          </label>
          <textarea
            name="requirement"
            value={formData.requirement}
            onChange={handleChange}
            required
            minLength={10}
            maxLength={2000}
            rows={4}
            className="w-full rounded-[7px] border border-[#555] bg-[#232321] px-4 py-3 text-sm text-white placeholder:text-[#8c8a85]"
            placeholder="Describe your website, app, or custom software idea..."
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-between rounded-full bg-[#f36a21] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#d95814] disabled:opacity-60"
        >
          <span>{loading ? 'Submitting...' : 'Submit Project Brief'}</span>
          <span>↗</span>
        </button>

        {submitted && (
          <p className="text-sm font-medium text-[#7ee787]" aria-live="polite">
            Thank you! Your project brief has been received.
          </p>
        )}
        {errorMessage && (
          <p className="text-sm font-medium text-[#ffb4a2]" aria-live="polite">
            {errorMessage}
          </p>
        )}
      </form>
    </div>
  );
}
