const URL = "https://contact-list-ir17.onrender.com/contacts";

export async function getContacts() {
    const response = await fetch(URL);
    if (!response.ok) {
        throw new Error("Server error");
    }
    const data = await response.json();

    return data;
}

export async function addContact(newContact) {
    const response = await fetch(URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newContact)
    });

    const data = await response.json();

    return data;
}

export async function deleteContact(id) {
    await fetch(`${URL}/${id}`, {
        method: "DELETE"
    });
}

export async function toggleFavorite(id, favorite) {
    const response = await fetch(`${URL}/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            favorite: favorite
        })
    });

    const data = await response.json();

    return data;
}

export async function updateContact(id, updatedContact) {
    const response = await fetch(`${URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedContact)
    });

    const data = await response.json();

    return data;
}