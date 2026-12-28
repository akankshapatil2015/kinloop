import { AlertCircle } from 'lucide-react';

/** A request-level error (e.g. "couldn't send the code"), announced as soon as it appears. */
export default function FormAlert({ message, id }: { message: string | null; id?: string }) {
  // Always rendered so the live region exists before the message arrives.
  return (
    <div id={id} role='alert' className={message ? '' : 'hidden'}>
      {message && (
        <p className='flex items-start gap-2 rounded-2xl border border-red-400/25 bg-red-400/10 px-4 py-3 text-sm text-red-100'>
          <AlertCircle size={18} className='mt-px shrink-0 text-danger' aria-hidden />
          {message}
        </p>
      )}
    </div>
  );
}
