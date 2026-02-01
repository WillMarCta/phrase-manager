import { useState } from 'react'
import { authAPI } from '../api'
import './LoginPage.css'
import SignUp from './SignUp'

function LoginPage({ onLoginSuccess }) {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [showSignUp, setShowSignUp] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        try {
            const response = await authAPI.login(username, password)
            const { access_token } = response.data

            localStorage.setItem('access_token', access_token)
            onLoginSuccess()
        } catch (err) {
            setError(err.response?.data?.detail || 'Error al iniciar sesión')
        } finally {
            setLoading(false)
        }
    }

    if (showSignUp) {
        return (
            <div className="login-container">
                <div className="login-box">
                    <h1 className="login-title">Phrase Manager</h1>
                    <SignUp
                        onCancel={() => setShowSignUp(false)}
                        onSignUpSuccess={() => { setShowSignUp(false); onLoginSuccess(); }}
                    />
                </div>
            </div>
        )
    }

    return (
        <div className="login-container">
            <div className="login-box">
                <h1 className="login-title">Phrase Manager</h1>

                <form onSubmit={handleSubmit} className="login-form">
                    <div className="form-group">
                        <label htmlFor="username">Usuario</label>
                        <input
                            id="username"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Ingresa tu usuario"
                            disabled={loading}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Contraseña</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Ingresa tu contraseña"
                            disabled={loading}
                            required
                        />
                    </div>

                    {error && <div className="error-message">{error}</div>}

                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
                    </button>

                    <div className="auth-footer">
                        <button
                            type="button"
                            className="signup-icon"
                            onClick={() => setShowSignUp(true)}
                        >
                            ➕ Sign Up
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default LoginPage
