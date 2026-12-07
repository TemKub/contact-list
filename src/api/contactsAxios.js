import axios from "axios";

const api = axios.create({
    baseURL: "https://contact-list-ir17.onrender.com/contacts"
});

export async function getContacts() {
    const response = await api.get("");
    return response.data;
}

export async function addContact(newContact) {
    const response = await api.post("", newContact);
    return response.data;
}

export async function deleteContact(id) {
    await api.delete(`/${id}`);
}

export async function toggleFavorite(id, favorite) {
    const response = await api.patch(`/${id}`, {
        favorite: favorite
    });

    return response.data;
}

export async function updateContact(id, updatedContact) {
    const response = await api.put(`/${id}`, updatedContact);

    return response.data;
}