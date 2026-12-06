import { useState, useEffect } from "react";

function ContactForm({ onAdd, editingContact, onUpdate }) {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");

    useEffect(() => {
        if (editingContact !== null) {
            setName(editingContact.name);
            setPhone(editingContact.phone);
            setEmail(editingContact.email);
        }
    }, [editingContact]);

    async function handleSubmit(event) {
        event.preventDefault();

        if (editingContact !== null) {
            const updatedContact = {
                name: name,
                phone: phone,
                email: email,
                favorite: editingContact.favorite
            };

            await onUpdate(editingContact.id, updatedContact);
        } else {
            const newContact = {
                name: name,
                phone: phone,
                email: email,
                favorite: false
            };

            await onAdd(newContact);
        }

        setName("");
        setPhone("");
        setEmail("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
            />

            <input
                type="tel"
                placeholder="Phone"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                required
            />

            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
            />

            <button type="submit">
                {editingContact !== null ? "Save" : "Add Contact"}
            </button>
        </form>
    );
}

export default ContactForm;