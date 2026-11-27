
import { FormEvent, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { enquiryTypes } from '../data/content'

type St = {
  k: 'idle' | 'ok' | 'err'
  m?: string
}

const WHATSAPP_NUMBER = '919629141334'

const inp =
  'w-full border-b border-espresso/40 bg-transparent py-3 outline-none transition focus:border-gold'

export default function EnquiryForm({ dark }: { dark?: boolean }) {
  const [sp] = useSearchParams()
  const [st, setSt] = useState<St>({ k: 'idle' })
  const [errs, setErrs] = useState<Record<string, string>>({})

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const form = e.currentTarget
    const f = new FormData(form)

    // Honeypot spam protection
    if (f.get('website')) return

    const v = (k: string) => String(f.get(k) || '').trim()

    const er: Record<string, string> = {}

    if (v('name').length < 2) {
      er.name = 'Please enter your name.'
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email'))) {
      er.email = 'Enter a valid email address.'
    }

    if (!/^\+?[0-9\s-]{8,16}$/.test(v('phone'))) {
      er.phone = 'Enter a valid contact number.'
    }

    if (!v('type')) {
      er.type = 'Select an enquiry type.'
    }

    if (v('message').length < 10) {
      er.message = 'Please describe your requirement (min. 10 characters).'
    }

    const file = f.get('file') as File
    const hasFile = !!file && file.size > 0

    if (
      hasFile &&
      (
        !['image/jpeg', 'image/png', 'image/webp'].includes(file.type) ||
        file.size > 5 * 1024 * 1024
      )
    ) {
      er.file = 'JPG, PNG or WebP only, max 5 MB.'
    }

    setErrs(er)
    setSt({ k: 'idle' })

    if (Object.keys(er).length) return

    const enquiry = [
      '*NEW WEBSITE ENQUIRY — LABEL KULSUM*',
      '',
      `*Name:* ${v('name')}`,
      `*Company / Brand:* ${v('company') || 'Not provided'}`,
      `*Email:* ${v('email')}`,
      `*Contact Number:* ${v('phone')}`,
      '',
      `*Enquiry Type:* ${v('type')}`,
      '',
      '*Requirement:*',
      v('message'),
      '',
      hasFile
        ? `*Reference Image:* ${file.name}\n(I will attach this image separately in WhatsApp.)`
        : '*Reference Image:* Not provided',
      '',
      'Sent through the official Label Kulsum website.'
    ].join('\n')

    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(enquiry)}`

    const whatsappWindow = window.open(whatsappUrl, '_blank')

    if (whatsappWindow) {
      whatsappWindow.opener = null
      setSt({
        k: 'ok',
        m: 'WhatsApp is opening with your enquiry. Please review the message and press Send to complete your enquiry.'
      })
    } else {
      window.location.href = whatsappUrl
    }
  }

  const F = ({
    id,
    label,
    children
  }: {
    id: string
    label: string
    children: React.ReactNode
  }) => (
    <div>
      <label htmlFor={id} className="eyebrow">
        {label}
      </label>
      {children}
      {errs[id] && (
        <p role="alert" className="mt-1 text-xs text-red-800">
          {errs[id]}
        </p>
      )}
    </div>
  )

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={`grid gap-8 md:grid-cols-2 ${
        dark
          ? 'text-ivory [&_input]:border-ivory/40 [&_select]:border-ivory/40 [&_textarea]:border-ivory/40'
          : ''
      }`}
    >
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <F id="name" label="Full name *">
        <input
          id="name"
          name="name"
          autoComplete="name"
          className={inp}
        />
      </F>

      <F id="company" label="Company / brand (optional)">
        <input
          id="company"
          name="company"
          autoComplete="organization"
          className={inp}
        />
      </F>

      <F id="email" label="Email address *">
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          className={inp}
        />
      </F>

      <F id="phone" label="Contact number *">
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          className={inp}
        />
      </F>

      <F id="type" label="Type of enquiry *">
        <select
          id="type"
          name="type"
          defaultValue={sp.get('type') || ''}
          className={inp + ' [&>option]:text-espresso'}
        >
          <option value="">Select…</option>
          {enquiryTypes.map(t => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </F>

      <F id="file" label="Reference image (optional)">
        <input
          id="file"
          name="file"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className={inp + ' text-sm'}
        />
        <p className="mt-2 text-xs opacity-60">
          You can attach your selected image after WhatsApp opens.
        </p>
      </F>

      <div className="md:col-span-2">
        <F id="message" label="Description of requirement *">
          <textarea
            id="message"
            name="message"
            rows={4}
            className={inp}
          />
        </F>
      </div>

      <div className="md:col-span-2">
        <button
          type="submit"
          className={`btn ${dark ? 'btn-light' : ''}`}
        >
          Send business enquiry
        </button>

        <p aria-live="polite" className="mt-4 text-sm">
          {st.k === 'ok' && st.m}
          {st.k === 'err' && st.m}
        </p>
      </div>
    </form>
  )
}
