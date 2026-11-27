'use client';
import { useState } from 'react';
import { useFormState } from 'react-dom';
import Submit from './Submit';
import { login, register } from '@/app/actions';

export default function AuthForm({ next }) {
  const [mode, setMode] = useState('login');
  const [ls, la] = useFormState(login, {});
  const [rs, ra] = useFormState(register, {});
  const st = mode === 'login' ? ls : rs;
  return (
    <div className="auth">
      <h1 style={{ fontSize: 40 }}>{mode === 'login' ? 'Sign in' : 'Create your account'}</h1>
      <p style={{ color: 'var(--mute)' }}>
        {mode === 'login' ? 'Sign in to upload artworks, save collections and appreciate works.' : 'Join MUSEUM to share your art and build collections.'}
      </p>
      <div className="tabs">
        <button type="button" className={'chip' + (mode === 'login' ? ' on' : '')} onClick={() => setMode('login')}>Sign in</button>
        <button type="button" className={'chip' + (mode === 'register' ? ' on' : '')} onClick={() => setMode('register')}>Register</button>
      </div>
      <form action={mode === 'login' ? la : ra} key={mode}>
        <input type="hidden" name="next" value={next || ''} />
        {mode === 'register' && <label>Name<input name="name" autoComplete="name" required /></label>}
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Password<input name="password" type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} minLength={mode === 'register' ? 8 : undefined} required /></label>
        <div className="err">{st?.error}</div>
        <Submit className="btn rust">{mode === 'login' ? 'Sign in' : 'Create account'}</Submit>
      </form>
    </div>
  );
}
