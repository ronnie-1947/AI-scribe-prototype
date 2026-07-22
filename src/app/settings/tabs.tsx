'use client'

import React from 'react'
import { Tabs, Tab } from '@nextui-org/tabs'
import AccountSettings from './account-settings'
import TemplatesSettings from './templates'
import Membership from './membership'

interface Props {
  notesUsed: number
  noteLimit: number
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

const SettingsTabs = ({ user, notesUsed, noteLimit }: Props) => {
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
        <Membership notesUsed={notesUsed} noteLimit={noteLimit} />
      </Tab>
      <Tab key="templates" title="Templates">
        <TemplatesSettings templates={user.templates} />
      </Tab>
    </Tabs>
  )
}

export default SettingsTabs
