'use client'

import React, { useEffect, useState } from 'react'
import { Tabs, Tab } from '@nextui-org/tabs'
import AccountSettings from './account-settings'
import TemplatesSettings from './templates'
import Membership from './membership'
import { PlanType } from '@prisma/client'
import { useSelector } from 'react-redux'
import { RootState } from '@/redux/store'

interface Props {
  subscription: {
    id: string
    userId: string
    planType: PlanType
    trialEndsAt: Date | null
  } | null
  user: {
    name?: string | null
    email?: string | null
    image?: string | null
    password: boolean
    templates: {
      id: string
      name: string
      templateText: string | null
    }[]
  }
}

const SettingsTabs = ({ user, subscription }: Props) => {
  const [managePlanLink, setManagePlanLink] = useState('')
  const { appKey } = useSelector((state: RootState) => state.app)

  useEffect(() => {
    if (!appKey || !user.email) return
    ;(async function () {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_ADDR}/customer-portal`, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: `Bearer ${appKey}`
          },
          body: JSON.stringify({
            user_email: user.email
          })
        })
        const stripeLink: { url: string } = await response.json()
        setManagePlanLink(stripeLink.url)
      } catch (error) {}
    })()
  }, [appKey, user.email])

  return (
    <Tabs aria-label="options" color="primary" variant="bordered">
      <Tab key="profile" title="Profile">
        <AccountSettings
          name={user?.name || ''}
          email={user?.email || ''}
          image={user?.image || undefined}
          password={user.password || false}
        />
      </Tab>
      <Tab key="membership" title="Membership">
        <Membership subs={subscription} managePlanLink={managePlanLink} />
      </Tab>
      <Tab key="templates" title="Templates">
        <TemplatesSettings templates={user.templates} />
      </Tab>
    </Tabs>
  )
}

export default SettingsTabs
