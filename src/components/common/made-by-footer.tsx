import React from 'react'

function MadeByFooter() {
  return (
    <footer className="w-full text-center text-xs text-zinc-400">
      Made with{' '}
      <span aria-label="love" role="img">
        ❤️
      </span>{' '}
      by{' '}
      <a
        href="https://www.ripunjoybuddha.com"
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold underline"
      >
        Ripunjoy
      </a>
    </footer>
  )
}

export default MadeByFooter
