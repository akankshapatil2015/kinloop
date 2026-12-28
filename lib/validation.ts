import { z } from 'zod';

export const MIN_AGE = 18;
export const BIO_MAX_LENGTH = 200;

/** Whole years between a YYYY-MM-DD date of birth and `today`. */
export function ageOn(dateOfBirth: string, today = new Date()): number {
  const [year, month, day] = dateOfBirth.split('-').map(Number);
  let age = today.getFullYear() - year;
  const hadBirthday =
    today.getMonth() + 1 > month || (today.getMonth() + 1 === month && today.getDate() >= day);
  if (!hadBirthday) age -= 1;
  return age;
}

/** Latest date of birth that is old enough today, as YYYY-MM-DD (for the date picker's `max`). */
export function latestAllowedDateOfBirth(today = new Date()): string {
  const latest = new Date(today.getFullYear() - MIN_AGE, today.getMonth(), today.getDate());
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${latest.getFullYear()}-${pad(latest.getMonth() + 1)}-${pad(latest.getDate())}`;
}

const isRealDate = (value: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
};

export const emailSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Enter your email address')
    .pipe(z.email('Enter a valid email address, like name@example.com')),
});

export const personalSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Enter your name (at least 2 characters)')
    .max(50, 'Name must be 50 characters or fewer'),
  dateOfBirth: z
    .string()
    .min(1, 'Enter your date of birth')
    .refine(isRealDate, 'Enter a real date')
    .refine((value) => ageOn(value) >= MIN_AGE, `You must be ${MIN_AGE} or older to join`)
    .refine((value) => ageOn(value) <= 120, 'Enter a real date of birth'),
  // Accepts "98765 43210", "+91 98765-43210" or "098765 43210" and stores the 10 digits.
  phone: z
    .string()
    .trim()
    .min(1, 'Enter your mobile number')
    .transform((value) => value.replace(/[\s()-]/g, '').replace(/^(\+91|91|0)(?=\d{10}$)/, ''))
    .pipe(z.string().regex(/^[6-9]\d{9}$/, 'Enter a 10-digit Indian mobile number')),
  pronouns: z.string().min(1, 'Choose your pronouns, or “Prefer not to say”'),
  bio: z
    .string()
    .trim()
    .max(BIO_MAX_LENGTH, `Bio must be ${BIO_MAX_LENGTH} characters or fewer`),
});

export const additionalSchema = z.object({
  state: z.string().min(1, 'Choose your state'),
  city: z.string().min(1, 'Choose your city'),
});

export type PersonalInput = z.input<typeof personalSchema>;
export type PersonalValues = z.output<typeof personalSchema>;
