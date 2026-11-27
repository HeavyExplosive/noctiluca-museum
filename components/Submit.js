'use client';
import { useFormStatus } from 'react-dom';

export default function Submit({ children, className = 'btn' }) {
  const { pending } = useFormStatus();
  return <button className={className} disabled={pending}>{pending ? 'Please wait' : children}</button>;
}
