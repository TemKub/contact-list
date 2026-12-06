import ContactCard from "./ContactCard";

function ContactList({ contacts, onDelete, onFavorite, onEdit }) {
    if (contacts.length === 0) {
        return <p>No contacts yet</p>;
    }

    return (
        <div className="contact-list">
            {contacts.map((contact) => (
                <ContactCard
                    key={contact.id}
                    contact={contact}
                    onDelete={onDelete}
                    onFavorite={onFavorite}
                    onEdit={onEdit}
                />
            ))}
        </div>
    );
}

export default ContactList;

