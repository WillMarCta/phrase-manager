import PhraseCard from './PhraseCard'
import './PhraseList.css'

function PhraseList({ phrases, onEdit, onDelete }) {
    if (phrases.length === 0) {
        return (
            <div className="empty-state">
                <p>No hay frases aún. ¡Crea una nueva para comenzar!</p>
            </div>
        )
    }

    return (
        <div className="phrase-list">
            {phrases.map(phrase => (
                <PhraseCard
                    key={phrase.id}
                    phrase={phrase}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    )
}

export default PhraseList
