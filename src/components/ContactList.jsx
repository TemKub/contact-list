import ContactCard from "./ContactCard";

function ContactList({ contacts, onDelete, onFavorite }) {
    return (
        <div className="contact-list">
            {contacts.map((contact) => (
                <ContactCard
                    key={contact.id}
                    contact={contact}
                    onDelete={onDelete}
                    onFavorite={onFavorite}
                />
            ))}
        </div>
    );
}

export default ContactList;