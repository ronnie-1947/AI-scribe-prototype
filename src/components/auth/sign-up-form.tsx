'use client'

import { signUp_via_credentials } from '@/actions/auth'
import { Input } from '@nextui-org/input'
import React from 'react'
import { useFormState } from 'react-dom'
import FormButton from '../common/form-button'

function SignUpForm() {
  const [formState, signUpAction] = useFormState(signUp_via_credentials, {
    errors: {}
  })

  return (
    <form action={signUpAction}>
      <div className="flex my-4">
        <Input
          label="Full Name"
          labelPlacement="outside"
          name="name"
          type="text"
          placeholder="John Doe"
          errorMessage={formState.errors?.name?.join(', ')}
          isInvalid={!!formState.errors.name}
          required
        />
      </div>
      <div className="flex my-4">
        <Input
          label="Email"
          labelPlacement="outside"
          name="email"
          type="email"
          placeholder="John@example.com"
          errorMessage={formState.errors?.email?.join(', ')}
          isInvalid={!!formState.errors?.email}
          required
        />
      </div>
      <div className="flex my-4">
        <Input
          label="Password"
          labelPlacement="outside"
          name="password"
          type="password"
          placeholder="********"
          errorMessage={formState.errors?.password?.join(', ')}
          isInvalid={!!formState.errors.password}
          required
        />
      </div>
      <div className="flex">
        <Input
          label="Confirm Password"
          labelPlacement="outside"
          name="confirm_password"
          type="text"
          placeholder="********"
          errorMessage={formState.errors?.confirmPassword?.join(', ')}
          isInvalid={!!formState.errors?.confirmPassword}
          required
        />
      </div>
      <div className="mt-5">
        {formState.errors?._form && (
          <div className="p-1 mb-3 tracking-tight bg-red-200 border border-red-300 rounded text-sm dark:text-red-900">
            {formState.errors._form?.join(', ')}
          </div>
        )}
        <FormButton fullWidth={true}>Sign Up</FormButton>
      </div>
    </form>
  )
}

export default SignUpForm
