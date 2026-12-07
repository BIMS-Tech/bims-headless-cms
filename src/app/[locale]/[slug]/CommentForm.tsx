'use client';

import { useState } from 'react';

/** Same field treatment as the Careers filters: white, hairline ring, primary focus ring. */
const field =
  'w-full rounded-md bg-white px-4 py-3 font-inter text-sm text-text ring-1 ring-black/[0.08] ' +
  'placeholder:text-[#737778] focus:outline-none focus:ring-2 focus:ring-primary';

export function CommentForm() {
  const [form, setForm] = useState({ name: '', email: '', comment: '' });

  return (
    <form onSubmit={e => e.preventDefault()} className="flex flex-col gap-4">
      <div className="flex flex-col gap-4 sm:flex-row">
        <input
          type="text"
          placeholder="Your Name"
          aria-label="Your name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          className={`${field} flex-1`}
        />
        <input
          type="email"
          placeholder="Your Mail"
          aria-label="Your email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
          className={`${field} flex-1`}
        />
      </div>
      <textarea
        placeholder="Write your comment..."
        aria-label="Your comment"
        rows={6}
        value={form.comment}
        onChange={e => setForm({ ...form, comment: e.target.value })}
        className={`${field} resize-none`}
      />
      <div>
        <button
          type="submit"
          className="press flex h-10 items-center justify-center gap-1.5 rounded-full bg-primary px-6 font-inter text-base leading-[22px] text-white shadow-control hover:bg-primary-dark"
        >
          Submit Comment
        </button>
      </div>
    </form>
  );
}
