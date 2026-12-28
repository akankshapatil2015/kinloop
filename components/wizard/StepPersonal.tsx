'use client';

import { ArrowRight } from 'lucide-react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  BIO_MAX_LENGTH,
  latestAllowedDateOfBirth,
  personalSchema,
  type PersonalInput,
  type PersonalValues,
} from '@/lib/validation';
import type { SignupData } from '@/types/signup';
import { Input, Select, TextArea } from '@/components/ui/Field';
import StepHeading from '@/components/ui/StepHeading';

const PRONOUNS = [
  ['she/her', 'She / her'],
  ['he/him', 'He / him'],
  ['they/them', 'They / them'],
  ['other', 'Other'],
  ['prefer-not-to-say', 'Prefer not to say'],
] as const;

export default function StepPersonal({
  data,
  onContinue,
}: {
  data: SignupData;
  onContinue: (values: PersonalValues) => void;
}) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<PersonalInput, unknown, PersonalValues>({
    resolver: zodResolver(personalSchema),
    mode: 'onTouched',
    defaultValues: {
      name: data.name,
      dateOfBirth: data.dateOfBirth,
      phone: data.phone,
      pronouns: data.pronouns,
      bio: data.bio,
    },
  });
  const bioLength = useWatch({ control, name: 'bio' })?.length ?? 0;

  return (
    <form noValidate onSubmit={handleSubmit(onContinue)} className='step-enter space-y-6'>
      <StepHeading eyebrow='Tell us about you' title='Let’s get to know you.'>
        A few details so people know who they’re meeting.
      </StepHeading>

      <Input label='Name' autoComplete='name' error={errors.name?.message} {...register('name')} />

      <div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
        <Input
          label='Date of birth'
          type='date'
          autoComplete='bday'
          max={latestAllowedDateOfBirth()}
          hint='You need to be 18 or older.'
          error={errors.dateOfBirth?.message}
          {...register('dateOfBirth')}
        />
        <Input
          label='Mobile number'
          type='tel'
          inputMode='tel'
          autoComplete='tel-national'
          placeholder='98765 43210'
          hint='10 digits; +91 is optional.'
          error={errors.phone?.message}
          {...register('phone')}
        />
      </div>

      <Select label='Pronouns' error={errors.pronouns?.message} {...register('pronouns')}>
        <option value=''>Choose…</option>
        {PRONOUNS.map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </Select>

      <TextArea
        label='Bio'
        optional
        rows={4}
        maxLength={BIO_MAX_LENGTH}
        placeholder='Weekend hiker, board-game fan, always up for chai…'
        hint={`${bioLength} of ${BIO_MAX_LENGTH} characters`}
        error={errors.bio?.message}
        {...register('bio')}
      />

      <button type='submit' className='primary-btn flex items-center justify-center gap-2'>
        Continue <ArrowRight size={18} aria-hidden />
      </button>
    </form>
  );
}
