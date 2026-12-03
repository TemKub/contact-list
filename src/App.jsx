import { useState, useEffect } from "react";
import "./App.css";
import ContactList from "./components/ContactList";
import ContactForm from "./components/ContactForm";
import { getContacts, addContact, deleteContact, toggleFavorite } from "./api/contactsFetch";

function App() {
  const [contacts, setContacts] = useState([]);

  async function handleToggleFavorite(id, favorite) {
    await toggleFavorite(id, !favorite);
    await loadContacts();
  }

  async function loadContacts() {
    const data = await getContacts();
    setContacts(data);
  }

  async function handleAddContact(newContact) {
    await addContact(newContact);
    await loadContacts();
  }

  async function handleDeleteContact(id) {
    const result = confirm("Delete this contact?");

    if (result === true) {
      await deleteContact(id);
      await loadContacts();
    }
  }

  useEffect(() => {
    loadContacts();
  }, []);

  return (
      <div className="container">
        <h1>Contact List</h1>

        <ContactForm onAdd={handleAddContact} />

        <ContactList
            contacts={contacts}
            onDelete={handleDeleteContact}
            onFavorite={handleToggleFavorite}
        />
      </div>
  );
}

export default App;