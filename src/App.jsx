import { useState, useEffect } from "react";
import "./App.css";
import ContactList from "./components/ContactList";
import ContactForm from "./components/ContactForm";

import {
  getContacts,
  addContact,
  deleteContact,
  toggleFavorite,
  updateContact
} from "./api/contactsAxios";

function App() {
  const [contacts, setContacts] = useState([]);
  const [editingContact, setEditingContact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  async function loadContacts() {
    setLoading(true);
    setError("");

    try {
      const data = await getContacts();
      setContacts(data);
    } catch {
      setError("Failed to load contacts");
    } finally {
      setLoading(false);
    }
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

  async function handleToggleFavorite(id, favorite) {
    await toggleFavorite(id, !favorite);
    await loadContacts();
  }

  async function handleUpdateContact(id, updatedContact) {
    await updateContact(id, updatedContact);
    setEditingContact(null);
    await loadContacts();
  }

  useEffect(() => {
    loadContacts();
  }, []);

  const filteredContacts = contacts.filter((contact) => {
    const matchesSearch = contact.name.toLowerCase().includes(search.toLowerCase());

    if (onlyFavorites === true) {
      return matchesSearch && contact.favorite === true;
    } else {
      return matchesSearch;
      <label className="favorite-filter">
        <input
            type="checkbox"
            checked={onlyFavorites}
            onChange={(event) => setOnlyFavorites(event.target.checked)}
        />
        Only favorites
      </label>
    }
  });

  return (
      <div className="container">
        <h1>Contact List</h1>

        <input
            className="search-input"
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
        />

        <ContactForm
            onAdd={handleAddContact}
            editingContact={editingContact}
            onUpdate={handleUpdateContact}
        />

        {loading && <p>Loading...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
            <ContactList
                contacts={filteredContacts}
                onDelete={handleDeleteContact}
                onFavorite={handleToggleFavorite}
                onEdit={setEditingContact}
            />
        )}
      </div>
  );
}

export default App;