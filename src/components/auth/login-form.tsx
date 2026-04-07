'use client'

import { signIn_via_credentials } from '@/actions/auth'
import { Input } from '@nextui-org/input'
import React from 'react'
import { useFormState} from 'react-dom'
import { IconEyeFilled, IconEyeShashFilled } from '../ui/icons'
import FormButton from '../common/form-button'

function LoginForm() {
  const [isVisible, setIsVisible] = React.useState(false)
  const [formState, loginAction] = useFormState(signIn_via_credentials, {
    errors: {}
  })

  const toggleVisibility = () => setIsVisible(!isVisible);

  return (
    <form action={loginAction}>
      <div className="flex flex-col">
        <Input
          label="Email"
          labelPlacement="outside"
          type="email"
          name="email"
          placeholder="John@example.com"
          isInvalid={!!formState.errors?.email}
          errorMessage={formState.errors?.email?.join(', ')}
          required
        />
      </div>
      <div className="flex flex-col my-4">
        <Input
          label="Password"
          labelPlacement="outside"
          endContent={
            <button className="focus:outline-none" type="button" onClick={toggleVisibility}>
              {isVisible ? (
                <IconEyeShashFilled className="text-2xl text-default-400 pointer-events-none" />
              ) : (
                <IconEyeFilled className="text-2xl text-default-400 pointer-events-none" />
              )}
            </button>
          }
          type={isVisible ? 'text' : 'password'}
          name="password"
          placeholder="Enter password"
          isInvalid={!!formState.errors?.password}
          errorMessage={formState.errors?.password?.join(', ')}
          required
        />
      </div>
      <div className="mt-5">
        {formState.errors?._form && (
          <div className="p-1 mb-3 tracking-tight bg-red-200 border border-red-300 rounded text-sm dark:text-red-900">
            {formState.errors._form?.join(', ')}
          </div>
        )}
        <FormButton fullWidth={true}>Login</FormButton>
      </div>
    </form>
  )
}

export default LoginForm
