function ContactCard({ contact, onDelete, onFavorite, onEdit }) {
    return (
        <div className="contact-card">
            <h2>{contact.name}</h2>
            <p>{contact.phone}</p>
            <p>{contact.email}</p>

            <button onClick={() => onFavorite(contact.id, contact.favorite)}>
                {contact.favorite ? "★" : "☆"}
            </button>

            <button onClick={() => onEdit(contact)}>
                Edit
            </button>

            <button onClick={() => onDelete(contact.id)}>
                Delete
            </button>
        </div>
    );
}

export default ContactCard;