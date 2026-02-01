import { useState, useEffect } from 'react'
import { phrasesAPI } from '../api'
import PhraseForm from '../components/PhraseForm'
import PhraseList from '../components/PhraseList'
import './PhraseManager.css'

function PhraseManager({ onLogout }) {
    const [phrases, setPhrases] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [showForm, setShowForm] = useState(false)
    const [editingPhrase, setEditingPhrase] = useState(null)

    useEffect(() => {
        fetchPhrases()
    }, [])

    const fetchPhrases = async () => {
        setLoading(true)
        setError('')
        try {
            const response = await phrasesAPI.getAll()
            setPhrases(response.data)
        } catch (err) {
            setError('Error al cargar las frases')
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    const handleAddPhrase = () => {
        setEditingPhrase(null)
        setShowForm(true)
    }

    const handleEditPhrase = (phrase) => {
        setEditingPhrase(phrase)
        setShowForm(true)
    }

    const handleDeletePhrase = async (phraseId) => {
        if (window.confirm('¿Estás seguro de que quieres eliminar esta frase?')) {
            try {
                await phrasesAPI.delete(phraseId)
                setPhrases(phrases.filter(p => p.id !== phraseId))
            } catch (err) {
                setError('Error al eliminar la frase')
                console.error(err)
            }
        }
    }

    const handleFormSubmit = async (formData) => {
        try {
            if (editingPhrase) {
                await phrasesAPI.update(editingPhrase.id, formData)
            } else {
                await phrasesAPI.create(formData)
            }
            setShowForm(false)
            setEditingPhrase(null)
            fetchPhrases()
        } catch (err) {
            setError(editingPhrase ? 'Error al actualizar la frase' : 'Error al crear la frase')
            console.error(err)
        }
    }

    return (
        <div className="phrase-manager">
            <header className="manager-header">
                <h1>Phrase Manager</h1>
                <button onClick={onLogout} className="logout-button">
                    Cerrar Sesión
                </button>
            </header>

            <main className="manager-main">
                <div className="manager-controls">
                    <button
                        onClick={handleAddPhrase}
                        className="add-phrase-button"
                    >
                        Agregar Frase
                    </button>
                </div>

                {error && <div className="error-message">{error}</div>}

                {showForm && (
                    <PhraseForm
                        phrase={editingPhrase}
                        onSubmit={handleFormSubmit}
                        onCancel={() => setShowForm(false)}
                    />
                )}

                {loading ? (
                    <div className="loading-message">Cargando frases...</div>
                ) : (
                    <PhraseList
                        phrases={phrases}
                        onEdit={handleEditPhrase}
                        onDelete={handleDeletePhrase}
                    />
                )}
            </main>
        </div>
    )
}

export default PhraseManager
