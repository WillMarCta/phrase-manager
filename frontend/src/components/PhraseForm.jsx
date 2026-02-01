import { useState, useEffect } from 'react'
import './PhraseForm.css'

function PhraseForm({ phrase, onSubmit, onCancel }) {
    const [formData, setFormData] = useState({
        english: '',
        spanish: '',
        context: '',
    })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        if (phrase) {
            setFormData({
                english: phrase.english,
                spanish: phrase.spanish,
                context: phrase.context,
            })
        }
    }, [phrase])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        try {
            if (!formData.english || !formData.spanish) {
                setError('Los campos de inglés y español son obligatorios')
                setLoading(false)
                return
            }
            await onSubmit(formData)
        } catch (err) {
            setError('Error al guardar la frase')
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="phrase-form-container">
            <div className="phrase-form-overlay" onClick={onCancel}></div>
            <form className="phrase-form" onSubmit={handleSubmit}>
                <h2>{phrase ? 'Editar Frase' : 'Nueva Frase'}</h2>

                {error && <div className="form-error">{error}</div>}

                <div className="form-group">
                    <label htmlFor="english">Inglés *</label>
                    <input
                        id="english"
                        type="text"
                        name="english"
                        value={formData.english}
                        onChange={handleChange}
                        placeholder="Ej: Actions speak louder than words"
                        required
                        disabled={loading}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="spanish">Español *</label>
                    <input
                        id="spanish"
                        type="text"
                        name="spanish"
                        value={formData.spanish}
                        onChange={handleChange}
                        placeholder="Ej: Las acciones hablan más que las palabras"
                        required
                        disabled={loading}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="context">Contexto</label>
                    <textarea
                        id="context"
                        name="context"
                        value={formData.context}
                        onChange={handleChange}
                        placeholder="Describe el contexto en el que se usa esta frase (opcional)"
                        disabled={loading}
                        rows="4"
                    />
                </div>

                <div className="form-actions">
                    <button
                        type="submit"
                        className="submit-button"
                        disabled={loading}
                    >
                        {loading ? 'Guardando...' : 'Guardar'}
                    </button>
                    <button
                        type="button"
                        className="cancel-button"
                        onClick={onCancel}
                        disabled={loading}
                    >
                        Cancelar
                    </button>
                </div>
            </form>
        </div>
    )
}

export default PhraseForm
