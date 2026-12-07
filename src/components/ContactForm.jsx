import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
    name: yup.string()
        .trim()
        .required("Enter your name")
        .min(2, "Minimum 2 characters"),

    phone: yup.string()
        .trim()
        .required("Enter phone number")
        .min(7, "Phone number is too short"),

    email: yup.string()
        .trim()
        .required("Enter email")
        .email("Invalid email")
});

function ContactForm({ onAdd, editingContact, onUpdate }) {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            name: "",
            phone: "",
            email: ""
        }
    });

    useEffect(() => {
        if (editingContact !== null) {
            reset({
                name: editingContact.name,
                phone: editingContact.phone,
                email: editingContact.email
            });
        }
    }, [editingContact, reset]);

    async function onSubmit(data) {
        if (editingContact !== null) {
            const updatedContact = {
                name: data.name,
                phone: data.phone,
                email: data.email,
                favorite: editingContact.favorite
            };

            await onUpdate(editingContact.id, updatedContact);
        } else {
            const newContact = {
                name: data.name,
                phone: data.phone,
                email: data.email,
                favorite: false
            };

            await onAdd(newContact);
        }

        reset({
            name: "",
            phone: "",
            email: ""
        });
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="form-field">
                <input
                    type="text"
                    placeholder="Name"
                    {...register("name")}
                />

                {errors.name && (
                    <p className="form-error">{errors.name.message}</p>
                )}
            </div>

            <div className="form-field">
                <input
                    type="tel"
                    placeholder="Phone"
                    {...register("phone")}
                />

                {errors.phone && (
                    <p className="form-error">{errors.phone.message}</p>
                )}
            </div>

            <div className="form-field">
                <input
                    type="text"
                    placeholder="Email"
                    {...register("email")}
                />

                {errors.email && (
                    <p className="form-error">{errors.email.message}</p>
                )}
            </div>

            <button type="submit">
                {editingContact !== null ? "Save" : "Add Contact"}
            </button>

            <button
                type="button"
                className="clear-btn"
                onClick={() => reset({
                    name: "",
                    phone: "",
                    email: ""
                })}
            >
                Clear
            </button>
        </form>
    );
}

export default ContactForm;