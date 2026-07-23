'use client'

import { Card } from '@/components/ui/card'
import { Input } from '@nextui-org/input'
import { Button } from '@nextui-org/button'
import { useEffect, useState } from 'react'
import {
  clearOpenAIKey,
  getOpenAIKey,
  getOpenAIKeyExpiry,
  isValidKeyShape,
  setOpenAIKey,
  OPENAI_KEY_TTL_DAYS
} from '@/lib/openai-key'

const OpenAiKeySettings = () => {
  const [value, setValue] = useState('')
  const [savedExpiry, setSavedExpiry] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [justSaved, setJustSaved] = useState(false)

  const refresh = () => {
    setSavedExpiry(getOpenAIKey() ? getOpenAIKeyExpiry() : null)
  }

  useEffect(() => {
    refresh()
  }, [])

  const handleSave = () => {
    const trimmed = value.trim()
    if (!isValidKeyShape(trimmed)) {
      setError('That doesn’t look like an OpenAI key. It should start with "sk-".')
      return
    }
    setOpenAIKey(trimmed)
    setValue('')
    setError(null)
    setJustSaved(true)
    refresh()
    setTimeout(() => setJustSaved(false), 2500)
  }

  const handleClear = () => {
    clearOpenAIKey()
    setError(null)
    setJustSaved(false)
    refresh()
  }

  return (
    <section className="mt-10 min-h-[calc(100vh_-118px-_theme(spacing.20))]">
      <h1 className="text-slate-800 dark:text-slate-300 text-2xl">OpenAI API Key</h1>
      <Card className="p-5 md:p-7 mt-1 flex flex-col gap-5">
        <p className="text-slate-700 dark:text-slate-200 text-[15px] leading-6">
          This is a free portfolio demo of an AI scribe, so it doesn&apos;t ship with a paid OpenAI key. To generate
          clinical notes, add your own key below. It&apos;s kept only in your own browser for {OPENAI_KEY_TTL_DAYS} days
          and then automatically cleared. <span className="font-medium">We do not save your key in our database</span> —
          it never leaves your browser except to call OpenAI on your behalf, so we have no control over it and you can
          remove it any time.
        </p>

        <div className="p-5 border rounded">
          <h2 className="mb-3 text-lg text-slate-800 dark:text-slate-300">How to get a key</h2>
          <ol className="list-decimal list-inside text-slate-700 dark:text-slate-200 text-[15px] leading-7">
            <li>
              Open{' '}
              <a
                href="https://platform.openai.com/api-keys"
                target="_blank"
                rel="noreferrer"
                className="text-primary underline"
              >
                platform.openai.com/api-keys
              </a>{' '}
              and sign in (or create an OpenAI account).
            </li>
            <li>
              Make sure your account has billing set up with a little credit at{' '}
              <a
                href="https://platform.openai.com/settings/organization/billing"
                target="_blank"
                rel="noreferrer"
                className="text-primary underline"
              >
                Billing
              </a>
              . A few notes cost only a fraction of a cent.
            </li>
            <li>
              Click <span className="font-medium">Create new secret key</span>, give it a name, and copy the key (it
              starts with <span className="font-mono">sk-</span>).
            </li>
            <li>Paste it below and hit Save.</li>
          </ol>
        </div>

        <div className="p-5 border rounded flex flex-col gap-3">
          <h2 className="text-lg text-slate-800 dark:text-slate-300">Your key</h2>
          {savedExpiry ? (
            <div className="flex flex-col gap-3">
              <p className="text-green-700 dark:text-green-400 text-sm">
                A key is saved in this browser. It expires around {new Date(savedExpiry).toLocaleString()}.
              </p>
              <div>
                <Button color="danger" variant="bordered" onClick={handleClear}>
                  Remove key
                </Button>
              </div>
            </div>
          ) : (
            <>
              <Input
                label="OpenAI API key"
                labelPlacement="outside"
                placeholder="sk-..."
                type="password"
                value={value}
                onValueChange={val => {
                  setValue(val)
                  if (error) setError(null)
                }}
                isInvalid={!!error}
                errorMessage={error || undefined}
                autoComplete="off"
              />
              <div>
                <Button color="primary" onClick={handleSave} isDisabled={!value.trim()}>
                  Save key
                </Button>
              </div>
            </>
          )}
          {justSaved && <p className="text-green-700 dark:text-green-400 text-sm">Saved. You can generate notes now.</p>}
        </div>
      </Card>
    </section>
  )
}

export default OpenAiKeySettings
