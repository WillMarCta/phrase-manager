import { useState, useEffect } from 'react'
import './App.css'
import LoginPage from './pages/LoginPage'
import PhraseManager from './pages/PhraseManager'

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const token = localStorage.getItem('access_token')
        if (token) {
            setIsAuthenticated(true)
        }
        setLoading(false)
    }, [])

    const handleLoginSuccess = () => {
        setIsAuthenticated(true)
    }

    const handleLogout = () => {
        localStorage.removeItem('access_token')
        setIsAuthenticated(false)
    }

    if (loading) {
        return <div className="loading">Cargando...</div>
    }

    return (
        <>
            {isAuthenticated ? (
                <PhraseManager onLogout={handleLogout} />
            ) : (
                <LoginPage onLoginSuccess={handleLoginSuccess} />
            )}
        </>
    )
}

export default App
