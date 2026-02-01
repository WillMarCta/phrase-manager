import './PhraseCard.css'

function PhraseCard({ phrase, onEdit, onDelete }) {
    return (
        <div className="phrase-card">
            <div className="phrase-content">
                <div className="phrase-item">
                    <span className="phrase-label">English:</span>
                    <p className="phrase-text">{phrase.english}</p>
                </div>
                <div className="phrase-item">
                    <span className="phrase-label">Spanish:</span>
                    <p className="phrase-text">{phrase.spanish}</p>
                </div>
                {phrase.context && (
                    <div className="phrase-item">
                        <span className="phrase-label">Context:</span>
                        <p className="phrase-text">{phrase.context}</p>
                    </div>
                )}
            </div>
            <div className="phrase-actions">
                <button
                    onClick={() => onEdit(phrase)}
                    className="edit-button"
                >
                    Editar
                </button>
                <button
                    onClick={() => onDelete(phrase.id)}
                    className="delete-button"
                >
                    Eliminar
                </button>
            </div>
        </div>
    )
}

export default PhraseCard
