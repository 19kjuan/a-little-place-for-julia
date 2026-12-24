import { LockKeyhole, ArrowRight } from 'lucide-react'
import { motion, useAnimationControls } from 'motion/react'
import { useState, type FormEvent } from 'react'
import { config } from '../config'
import { normalize } from '../lib/text'
import { Starfield } from './Starfield'

export const ACCESS_KEY = 'a-little-place-unlocked'

export function PasswordGate({ onUnlock }: { onUnlock: () => void }) {
  const { access } = config
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)
  const controls = useAnimationControls()

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (normalize(value) === normalize(access.password)) {
      try {
        sessionStorage.setItem(ACCESS_KEY, '1')
      } catch {
        /* private mode: ignore */
      }
      onUnlock()
      return
    }
    setError(true)
    void controls.start({ x: [0, -10, 10, -6, 6, 0], transition: { duration: 0.45 } })
  }

  return (
    <motion.main
      className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-night px-6"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#19283d_0%,_#101827_60%)]" />
      <Starfield density={0.9} particles={10} shootingStars={false} />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="glass relative w-full max-w-sm rounded-3xl p-8 text-center shadow-2xl"
      >
        <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-gold">
          <LockKeyhole size={20} />
        </div>
        <h1 className="font-serif text-2xl text-cream">{access.title}</h1>
        <p className="mt-2 text-sm text-cream/60">{access.message}</p>
        <motion.form animate={controls} onSubmit={submit} className="mt-7 space-y-3">
          <label htmlFor="access-password" className="sr-only">
            {access.placeholder}
          </label>
          <input
            id="access-password"
            type="password"
            autoComplete="off"
            autoCapitalize="none"
            value={value}
            onChange={(e) => {
              setValue(e.target.value)
              setError(false)
            }}
            placeholder={access.placeholder}
            aria-invalid={error}
            aria-describedby="access-feedback"
            className="w-full rounded-full border border-cream/15 bg-night/60 px-5 py-3 text-center text-base text-cream placeholder:text-cream/35 focus:border-gold/60 focus:outline-none"
          />
          <button type="submit" className="btn-primary w-full">
            {access.button} <ArrowRight size={16} />
          </button>
        </motion.form>
        <p id="access-feedback" role="status" className={`mt-4 min-h-5 text-xs ${error ? 'text-rose' : 'text-cream/45'}`}>
          {error ? access.error : access.hint}
        </p>
      </motion.div>
    </motion.main>
  )
}
