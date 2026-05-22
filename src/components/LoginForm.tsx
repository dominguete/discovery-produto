'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginForm({ projectName }: { projectName: string }) {
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const router   = useRouter()

  useEffect(() => { inputRef.current?.focus() }, [])

  async function handleLogin() {
    if (!password) return
    setLoading(true); setError('')
    try {
      const res  = await fetch('/api/auth', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'login', password }) })
      const data = await res.json()
      if (res.ok) { router.push('/map') }
      else { setError(data.error ?? 'Erro ao autenticar.'); setPassword(''); inputRef.current?.focus() }
    } catch { setError('Erro de conexão. Tente novamente.') }
    finally   { setLoading(false) }
  }

  return (
    <div className="flex-1 flex">
      {/* Left brand panel */}
      <div className="w-[420px] bg-brand-dark flex flex-col justify-between p-12 flex-shrink-0">
        <div>
          {/* Logo */}
          <div className="flex items-center gap-2.5 mb-16">
            <div className="w-7 h-7 bg-brand-yellow rounded-dm-xs flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="5" stroke="#232323" strokeWidth="1.8"/>
                <path d="M7 4v3l2 1.5" stroke="#232323" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="text-white font-bold text-[15px] tracking-tight">Guidance</span>
          </div>

          <div className="text-brand-yellow text-[11px] font-bold uppercase tracking-[0.12em] mb-3">
            Discovery Map
          </div>
          <h1 className="text-white text-[32px] font-bold leading-tight tracking-tight mb-4">
            {projectName}
          </h1>
          <p className="text-white/50 text-[14px] leading-relaxed">
            Mapeie conversas, registre respostas e transforme descobertas em backlog de produto.
          </p>
        </div>

        {/* Bottom decorative dots */}
        <div className="flex gap-1.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className={`h-1 rounded-full transition-all ${i === 0 ? 'w-6 bg-brand-yellow' : 'w-1.5 bg-white/20'}`} />
          ))}
        </div>
      </div>

      {/* Right login panel */}
      <div className="flex-1 bg-ui-bg flex items-center justify-center">
        <div className="bg-white rounded-dm p-10 w-[400px] shadow-[0_4px_32px_rgba(0,0,0,0.06)] border border-ui-border">
          <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-ui-text3 mb-8">
            Acesso seguro
          </div>
          <h2 className="text-[22px] font-bold tracking-tight mb-1.5">Bem-vindo de volta</h2>
          <p className="text-[13px] text-ui-text2 mb-8">Entre com sua senha para acessar o mapa.</p>

          <div className="mb-5">
            <label className="block text-[10px] font-bold uppercase tracking-[0.08em] text-ui-text3 mb-1.5">
              Senha de acesso
            </label>
            <input
              ref={inputRef}
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
              placeholder="••••••••"
              className="w-full font-sans text-[13px] bg-ui-bg border border-ui-border rounded-dm-xs px-3.5 py-2.5 text-ui-text outline-none focus:border-brand-dark focus:bg-white transition-all"
            />
          </div>

          {error && <p className="text-[12px] text-ui-red mb-4">{error}</p>}

          <button
            onClick={handleLogin}
            disabled={loading || !password}
            className="w-full bg-brand-yellow text-brand-dark font-bold text-[13px] py-3 rounded-dm-xs hover:bg-brand-yellow-mid transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {loading ? 'Entrando…' : 'Entrar →'}
          </button>
        </div>
      </div>
    </div>
  )
}
