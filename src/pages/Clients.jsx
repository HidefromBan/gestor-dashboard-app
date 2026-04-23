import { useState, useEffect } from "react"

const STORAGE_KEY = "clients";

const emptyForm = {
    name: "",
    email: "",
    phone: "",
    company: "",
}


const Clients = () => {
    const [clients, setClients] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [showForm, setShowForm] = useState(false);


    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
        setClients(stored);
    }, [])


    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name.trim()) return;

        const newClient = {
            ...form,
            id: crypto.randomUUID(),
            createdAt: Date.now().toString(),
        }

        const updated = [...clients, newClient]
        setClients(updated);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
        setForm(emptyForm)
        setShowForm(false);
    }


    const handleDelete = (id) => {
        const updated = clients.filter((c) => c.id !== id)
        setClients(updated);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    }
    

    return (

        <div className="page">
            <div className="page-header">
                <h1 className="page-title">Clientes</h1>
                <button
                    className="btn-primary"
                    onClick={() => setShowForm(!showForm)}
                >

                    {showForm ? "Cancelar" : " + Nuevo Cliente"}
                </button>
            </div>


            {showForm && (
                <form className="card" onSubmit={ handleSubmit}>
                    <input
                        type="text"
                        name="name"
                        placeholder="Nombre *"
                        value={form.name}
                        onChange={handleChange}
                        className="input"
                    />
                    <input
                        type="text"
                        name="company"
                        placeholder="Empresa"
                        value={form.company}
                        onChange={handleChange}
                        className="input"
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                        className="input"
                    />
                    <input
                        type="text"
                        name="phone"
                        placeholder="Telefono"
                        value={form.phone}
                        onChange={handleChange}
                        className="input"
                    />
                    <button
                        type="submit"
                        className="btn-primary span-2">

                        Guardar cliente
                    </button>


                </form>
            )}


            {clients.length === 0 ? (
                <div className="empty-state">
                    <p>No hay clientes aún. Agrega el primero.</p>
                </div>
            ) : (
                <div className="card">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Nombre</th>
                                <th>Empresa</th>
                                <th>Email</th>
                                <th>Telefono</th>
                            </tr>
                        </thead>
                        <tbody>
                            {clients.map((c) => (
                                <tr key={c.id}>
                                    <td>{c.name || "-"}</td>
                                    <td>{c.company || "-"}</td>
                                    <td>{c.email || "-"}</td>
                                    <td>{c.phone || "-"}</td>
                                    <td>
                                        <button
                                            onClick={() => handleDelete(c.id)}
                                            className="btn-danger"
                                        >Eliminar</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )
            }

        </div>
    )
}

export { Clients }
