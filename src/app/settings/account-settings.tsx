'use client'

import FormButton from '@/components/common/form-button'
import { Avatar } from '@nextui-org/avatar'
import { Card } from '@/components/ui/card'
import { Input } from '@nextui-org/input'
import { useFormState } from 'react-dom'
import { updateUser, updatePassword } from '@/actions/user'
import { useRef } from 'react'


interface Props {
  name: string
  email: string
  image?: string
  password: boolean
}

const AccountSettings = ({ name, email, image, password }: Props) => {

  const [updateUserFormState, updateUserAction] = useFormState(updateUser, {
    errors: {}
  })
  const [updatePasswordFormState, updatePasswordAction] = useFormState(updatePassword, {
    errors: {}
  })

  const refForm = useRef<HTMLFormElement>(null)
  refForm.current?.reset()

  return (
    <section className="mt-10">
      <h1 className="text-slate-800 dark:text-slate-300 text-2xl">Account Settings</h1>
      <Card className="p-5 md:p-7 mt-1 flex flex-col gap-3">
        <div className="p-5 border rounded">
          <h2 className="mb-3 text-lg text-slate-800 dark:text-slate-300">Account details</h2>
          <div className="flex flex-col justify-center items-center gap-2 sm:flex-row sm:justify-start">
            <Avatar
              src={image || undefined}
              name={name
                .split(' ')
                .map(c => c[0])
                .join('')}
              className="w-28 h-28 text-large"
            />
            <div className="flex flex-col justify-center items-center mb-5 sm:items-start">
              <p className="dark:text-slate-300 text-slate-900 text-base">{name}</p>
              <p className="dark:text-slate-300 text-slate-900 text-base">{email}</p>
            </div>
          </div>

          <form action={updateUserAction}>
            <div className="flex flex-col my-5">
              <Input
                label="Full Name"
                placeholder="John Doe"
                defaultValue={name}
                name="name"
                isInvalid={!!updateUserFormState?.errors.name}
                errorMessage={updateUserFormState?.errors.name?.join(', ')}
                labelPlacement="outside"
                type="text"
              />
            </div>
            <div className="flex flex-col my-5">
              <Input
                label="Email"
                placeholder="johnDoe@example.com"
                defaultValue={email}
                name="email"
                disabled={true}
                labelPlacement="outside"
                type="text"
              />
            </div>
            {updateUserFormState?.errors?._form && (
              <div className="p-1 my-3 tracking-tight bg-red-200 border border-red-300 rounded text-sm dark:text-red-900">
                {updateUserFormState?.errors._form?.join(', ')}
              </div>
            )}
            <FormButton>Update Account</FormButton>
          </form>
        </div>

        <form ref={refForm} action={updatePasswordAction} className="p-5 border rounded">
          <h2 className="mb-5 text-lg text-slate-800 dark:text-slate-300">Change your Password</h2>
          {password && (
            <div className="flex flex-col mb-5">
              <Input
                label="Current Password"
                name="currentpassword"
                placeholder="Current Password"
                isInvalid={!!updatePasswordFormState?.errors.currentPassword}
                errorMessage={updatePasswordFormState?.errors.currentPassword?.[0]}
                required
                labelPlacement="outside"
                type="password"
              />
            </div>
          )}
          <div className="flex gap-2 flex-wrap sm:flex-nowrap mb-4">
            <Input
              label="New Password"
              className="mb-3 sm:mb-0"
              name="password"
              isInvalid={!!updatePasswordFormState?.errors.password}
              errorMessage={updatePasswordFormState?.errors.password?.[0]}
              placeholder="New Password"
              min={11}
              required
              labelPlacement="outside"
              type="password"
            />
            <Input
              label="Confirm Password"
              name="confirmpassword"
              isInvalid={!!updatePasswordFormState?.errors.confirmPassword}
              errorMessage={updatePasswordFormState?.errors.confirmPassword?.[0]}
              placeholder="Confirm Password"
              required
              labelPlacement="outside"
              type="password"
            />
          </div>
          {updatePasswordFormState?.errors?._form && (
            <div className="p-1 my-3 tracking-tight bg-red-200 border border-red-300 rounded text-sm dark:text-red-900">
              {updatePasswordFormState.errors._form?.join(', ')}
            </div>
          )}
          <FormButton>Update Password</FormButton>
        </form>
      </Card>
    </section>
  )
}

export default AccountSettings
