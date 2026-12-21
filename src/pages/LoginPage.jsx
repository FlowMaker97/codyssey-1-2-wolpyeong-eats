import { useCallback, useMemo, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { isSupabaseConfigured, supabaseConfigError } from '../lib/supabase'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateAuthForm({ email, password, confirmPassword, mode }) {
  const errors = {}
  const trimmedEmail = email.trim()

  if (!trimmedEmail) errors.email = '이메일을 입력해 주세요.'
  else if (!EMAIL_PATTERN.test(trimmedEmail)) errors.email = '올바른 이메일 형식이 아닙니다.'

  if (!password) errors.password = '비밀번호를 입력해 주세요.'
  else if (password.length < 6) errors.password = '비밀번호는 6자 이상이어야 합니다.'

  if (mode === 'signup') {
    if (!confirmPassword) errors.confirmPassword = '비밀번호를 한 번 더 입력해 주세요.'
    else if (confirmPassword !== password) errors.confirmPassword = '비밀번호가 서로 다릅니다.'
  }

  return errors
}

export default function LoginPage() {
  const { user, signIn, signUp } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from?.pathname || '/'

  const [mode, setMode] = useState('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const title = useMemo(() => (mode === 'signin' ? '로그인' : '회원가입'), [mode])

  const switchMode = useCallback((nextMode) => {
    setMode(nextMode)
    setErrors({})
    setFormError('')
  }, [])

  const handleSubmit = useCallback(
    async (event) => {
      event.preventDefault()
      const nextErrors = validateAuthForm({ email, password, confirmPassword, mode })
      setErrors(nextErrors)
      setFormError('')
      if (Object.keys(nextErrors).length > 0) return

      setSubmitting(true)
      const credentials = { email: email.trim(), password }
      const result = mode === 'signin' ? await signIn(credentials) : await signUp(credentials)
      setSubmitting(false)

      if (result.error) {
        setFormError(result.error.message || '인증 요청에 실패했습니다.')
        return
      }

      if (mode === 'signup' && !result.data?.session) {
        showToast('가입이 완료되었습니다. 이메일 확인이 켜져 있다면 메일함을 확인해 주세요.', {
          variant: 'info',
        })
        setMode('signin')
        return
      }

      showToast(mode === 'signin' ? '로그인했습니다.' : '회원가입 후 로그인했습니다.', {
        variant: 'success',
      })
      navigate(redirectTo, { replace: true })
    },
    [email, password, confirmPassword, mode, signIn, signUp, showToast, navigate, redirectTo],
  )

  if (user) {
    return <Navigate to={redirectTo} replace />
  }

  return (
    <div className="page page-narrow">
      <Card className="auth-card">
        <p className="page-kicker">Account</p>
        <h1>{title}</h1>
        <p className="auth-copy">
          맛집 등록·수정·삭제와 내 노트 화면은 로그인한 사용자만 이용할 수 있습니다.
        </p>
        {!isSupabaseConfigured ? (
          <div className="form-banner" role="alert">
            {supabaseConfigError}
          </div>
        ) : null}

        <div className="auth-tabs" role="tablist" aria-label="로그인 또는 회원가입">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'signin'}
            className={`auth-tab ${mode === 'signin' ? 'is-active' : ''}`}
            onClick={() => switchMode('signin')}
          >
            로그인
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'signup'}
            className={`auth-tab ${mode === 'signup' ? 'is-active' : ''}`}
            onClick={() => switchMode('signup')}
          >
            회원가입
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {formError ? (
            <div className="form-banner" role="alert">
              {formError}
            </div>
          ) : null}

          <Input
            id="email"
            label="이메일"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            error={errors.email}
            autoComplete="email"
            required
            placeholder="you@example.com"
          />
          <Input
            id="password"
            label="비밀번호"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            error={errors.password}
            autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
            required
            helper="6자 이상 입력해 주세요."
          />
          {mode === 'signup' ? (
            <Input
              id="confirmPassword"
              label="비밀번호 확인"
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              error={errors.confirmPassword}
              autoComplete="new-password"
              required
            />
          ) : null}

          <Button type="submit" variant="primary" size="lg" loading={submitting} disabled={submitting}>
            {submitting ? '처리 중…' : mode === 'signin' ? '로그인하기' : '가입하기'}
          </Button>
        </form>
      </Card>
    </div>
  )
}
