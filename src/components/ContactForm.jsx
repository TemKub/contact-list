import { useState } from "react";

function ContactForm({ onAdd }) {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();

        const newContact = {
            name: name,
            phone: phone,
            email: email,
            favorite: false
        };

        await onAdd(newContact);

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

            <button type="submit">Add Contact</button>
        </form>
    );
}

export default ContactForm;