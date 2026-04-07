'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@nextui-org/button'
import { IconCheck, IconClose } from '@/components/ui/icons'
import { Input } from '@nextui-org/input'
import { PlanType } from '@prisma/client'
import { useState } from 'react'

interface MembershipProps {
  subs: {
    id: string
    userId: string
    planType: PlanType
    trialEndsAt: Date | null
  } | null
  managePlanLink: string
}

const messages = {
  basic:
    'You are currently using the Free tier, which includes limited access to features and support. Consider upgrading to enjoy more benefits',
  premium: 'You are currently using the Premium membership. Consider upgrading to enjoy more benefits',
  unlimited: 'You are currently using the unlimited membership.'
}

const Membership = ({ subs, managePlanLink }: MembershipProps) => {
  const [subscription, setSubscription] = useState(subs)
  const handleCancelMembership = async () => {
    const result = await fetch(`${process.env.NEXT_PUBLIC_API_ADDR}/subscriptions/me`, {
      headers: { accept: '*/*' },
      method: 'DELETE'
    })

    const currMembership = await result.json()
    setSubscription(currMembership)
  }

  return (
    <section className="mt-10 min-h-[calc(100vh_-118px-_theme(spacing.20))]">
      <h1 className="text-slate-800 dark:text-slate-300 text-2xl">Membership Info</h1>
      <Card className="p-5 md:p-7 mt-1 ">
        <div className="flex-col flex gap-3">
          {(!subscription || subscription.planType === 'BASIC') && (
            <p className="text-slate-700 dark:text-slate-200">{messages.basic}</p>
          )}
          {subscription && subscription.planType === 'PREMIUM' && (
            <p className="text-slate-700 dark:text-slate-200">{messages.premium}</p>
          )}
          {subscription && subscription.planType === 'UNLIMITED' && (
            <p className="text-slate-700 dark:text-slate-200">{messages.unlimited}</p>
          )}
        </div>
        <Button color="primary" disabled={!!!managePlanLink} className="mt-3">
          <a href={managePlanLink}>Manage membership</a>
        </Button>
      </Card>
    </section>
  )
}

export default Membership
