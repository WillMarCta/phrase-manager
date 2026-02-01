import { useState } from 'react'
import { usersAPI, authAPI } from '../api'
import './SignUp.css'

function SignUp({ onCancel, onSignUpSuccess }) {
    const [username, setUsername] = useState('')
    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    const validateEmail = (email) => {
        return /\S+@\S+\.\S+/.test(email)
    }

    const formatDetail = (detail) => {
        if (!detail) return null
        if (typeof detail === 'string') return detail
        if (Array.isArray(detail)) return detail.map(d => d.msg || JSON.stringify(d)).join('; ')
        if (typeof detail === 'object') return JSON.stringify(detail)
        return String(detail)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setSuccess('')

        if (!username.trim() || !fullName.trim() || !email.trim() || !password) {
            setError('Please fill all the fields')
            return
        }

        if (!validateEmail(email)) {
            setError('Please enter a valid email')
            return
        }

        if (password.length < 8) {
            setError('Password must be at least 8 characters')
            return
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match')
            return
        }

        setLoading(true)
        try {
            const payload = {
                username: username.trim(),
                email: email.trim(),
                password: password,
                full_name: fullName.trim(),
            }
            await usersAPI.register(payload)

            // Try to auto-login after successful registration
            try {
                const resp = await authAPI.login(username.trim(), password)
                const { access_token } = resp.data
                localStorage.setItem('access_token', access_token)
                setSuccess('Account created and signed in automatically.')
                if (onSignUpSuccess) onSignUpSuccess()
            } catch (loginErr) {
                // Registration succeeded but auto-login failed
                const loginDetailRaw = loginErr.response?.data?.detail
                const loginDetail = formatDetail(loginDetailRaw)
                setSuccess('Account created. Sign in manually.')
                if (loginDetail) setError(`Auto-login failed: ${loginDetail}`)
            }
        } catch (err) {
            const detail = formatDetail(err.response?.data?.detail) || 'Error creating account'
            setError(detail)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="signup-root">
            <form onSubmit={handleSubmit} className="signup-form">
                <div className="form-group">
                    <label htmlFor="username">Username</label>
                    <input
                        id="username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Choose a username"
                        disabled={loading}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="fullName">Full name</label>
                    <input
                        id="fullName"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        disabled={loading}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        disabled={loading}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Choose a password (min 8 chars)"
                        disabled={loading}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="confirmPassword">Confirm Password</label>
                    <input
                        id="confirmPassword"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Repeat your password"
                        disabled={loading}
                        required
                    />
                </div>

                {error && <div className="error-message">{error}</div>}
                {success && <div className="success-message">{success}</div>}

                <div className="signup-actions">
                    <button type="submit" className="signup-button" disabled={loading}>
                        {loading ? 'Creating...' : 'Sign Up'}
                    </button>
                    <button type="button" className="cancel-button" onClick={onCancel} disabled={loading}>
                        Back to Sign In
                    </button>
                </div>
            </form>
        </div>
    )
}

export default SignUp
