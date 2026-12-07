'use client';

import { useState } from 'react';
import styles from '@/app/wix/wix.module.css';

// Draft only: nothing is sent or stored. The real form (Supabase + privacy notice) is task T13.
export function WixContactForm() {
  const [tried, setTried] = useState(false);

  return (
    <form
      className={styles.form}
      onSubmit={(event) => {
        event.preventDefault();
        setTried(true);
      }}
    >
      <label>
        Your name*
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Email*
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Phone
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      <label>
        Your message*
        <textarea name="message" required />
      </label>
      <label>
        Describe yourself*
        <select name="role" required defaultValue="">
          <option value="" disabled>
            Choose one
          </option>
          <option>Homeowner</option>
          <option>Builder</option>
          <option>Developer</option>
          <option>Other</option>
        </select>
      </label>
      <button type="submit">Submit</button>
      <p className={styles.note} role="status">
        {tried ? 'Draft form: nothing was sent. Please call or email us for now.' : ''}
      </p>
    </form>
  );
}
