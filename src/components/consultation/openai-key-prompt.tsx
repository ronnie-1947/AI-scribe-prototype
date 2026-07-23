'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@nextui-org/button'
import ContentBox from '../common/content-box'

export type KeyPromptVariant = 'missing' | 'invalid' | 'quota'

const OPENING: Record<KeyPromptVariant, string> = {
  missing: 'Hi! This is a free demo of an AI scribe, so it doesn’t come with a paid OpenAI key of its own.',
  invalid: 'Hmm — OpenAI rejected that API key. It may be wrong, revoked, or expired.',
  quota: 'Your OpenAI key works, but the account is out of credit (OpenAI returned an "insufficient funds" error).'
}

function buildMessage(variant: KeyPromptVariant): string {
  const opening = OPENING[variant]
  const action =
    variant === 'quota'
      ? 'Add a little billing credit to your OpenAI account, then come back and this note will generate automatically.'
      : 'To generate your clinical note, add your own OpenAI API key — it only takes a minute:'

  const steps =
    variant === 'quota'
      ? ''
      : `

1. Open platform.openai.com/api-keys and sign in.
2. Click "Create new secret key" and copy it (it starts with sk-).
3. Go to Settings → OpenAI here and paste it in.
4. Return to this page — the note generates on its own.`

  const footer =
    variant === 'quota'
      ? ''
      : '\n\nWe do not save your key in our database — it stays only in your own browser for 7 days, so we have no control over it and you can remove it any time. This whole app is just a portfolio piece to show off a live medical scribe.'

  return `${opening}\n\n${action}${steps}${footer}`
}

function useTypewriter(text: string, speed = 12) {
  const [shown, setShown] = useState('')

  useEffect(() => {
    setShown('')
    let i = 0
    const id = setInterval(() => {
      i += 1
      setShown(text.slice(0, i))
      if (i >= text.length) clearInterval(id)
    }, speed)
    return () => clearInterval(id)
  }, [text, speed])

  return { shown, done: shown.length >= text.length }
}

const OpenAiKeyPrompt = ({ variant = 'missing' }: { variant?: KeyPromptVariant }) => {
  const message = buildMessage(variant)
  const { shown, done } = useTypewriter(message)

  return (
    <ContentBox>
      <div className="flex gap-3">
        <div className="shrink-0 h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-lg">🩺</div>
        <div className="flex flex-col gap-4 max-w-2xl">
          <p className="text-[15px] leading-6 text-slate-800 dark:text-slate-200 whitespace-pre-wrap tracking-wide">
            {shown}
            {!done && <span className="inline-block w-[2px] h-4 ml-[1px] align-middle bg-slate-500 animate-pulse" />}
          </p>
          {done && (
            <div className="flex flex-wrap gap-3">
              <Button as={Link} href="/settings?tab=openai" color="primary">
                Open Settings → OpenAI
              </Button>
              <Button
                as="a"
                href="https://platform.openai.com/api-keys"
                target="_blank"
                rel="noreferrer"
                variant="bordered"
              >
                Get an OpenAI key
              </Button>
            </div>
          )}
        </div>
      </div>
    </ContentBox>
  )
}

export default OpenAiKeyPrompt
