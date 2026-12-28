'use client';

import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { additionalSchema } from '@/lib/validation';
import { locations } from '@/data/locations';
import type { SignupData } from '@/types/signup';
import type { RequestResult } from './SignupWizard';
import { Select } from '@/components/ui/Field';
import FormAlert from '@/components/ui/FormAlert';
import Spinner from '@/components/ui/Spinner';
import StepHeading from '@/components/ui/StepHeading';

export default function StepAdditional({
  data,
  onSubmit,
}: {
  data: SignupData;
  onSubmit: (values: Pick<SignupData, 'state' | 'city'>) => Promise<RequestResult>;
}) {
  const [requestError, setRequestError] = useState<RequestResult>(null);
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting, isSubmitted },
  } = useForm({
    resolver: zodResolver(additionalSchema),
    mode: 'onTouched',
    defaultValues: { state: data.state, city: data.city },
  });
  // useWatch (not watch) so the React Compiler can memoize this component.
  const state = useWatch({ control, name: 'state' });
  const cities = state ? (locations[state] ?? []) : [];

  return (
    <form
      noValidate
      className='step-enter space-y-6'
      onSubmit={handleSubmit(async (values) => setRequestError(await onSubmit(values)))}
    >
      <StepHeading eyebrow='Find your scene' title='Where are you based?'>
        We use this to show you people and plans nearby.
      </StepHeading>

      <Select
        label='State'
        error={errors.state?.message}
        {...register('state', {
          // A city from the old state would be invalid, so clear it.
          onChange: () => setValue('city', '', { shouldValidate: isSubmitted }),
        })}
      >
        <option value=''>Choose your state</option>
        {Object.keys(locations).map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </Select>

      <Select
        label='City'
        disabled={!state}
        hint={state ? undefined : 'Choose a state first.'}
        error={errors.city?.message}
        {...register('city')}
      >
        <option value=''>{state ? 'Choose your city' : '—'}</option>
        {cities.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </Select>

      <FormAlert message={requestError} />

      <button type='submit' disabled={isSubmitting} className='primary-btn flex items-center justify-center gap-2'>
        {isSubmitting ? (
          <>
            <Spinner />
            Creating your profile…
          </>
        ) : (
          <>
            Create profile <ArrowRight size={18} aria-hidden />
          </>
        )}
      </button>
    </form>
  );
}
