import { useState, useEffect } from "react";
import "./formquote.css"

const FormQuote = ({ onSave }) => {
  const [client, setClient] = useState([]);
  const [selectedClient, setSelectedClient] = useState("");
  const [items, setItems] = useState([
    { description: "", quantity: "1", price: "0" }
  ]);

  const handleItemChange = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };

  const addItem = () => {
    setItems([
      ...items,
      { description: "", quantity: "1", price: "0" }
    ]);
  };

  const total = items.reduce((acc, item) => {
    const qty = parseFloat(item.quantity) || 0;
    const price = parseFloat(item.price) || 0;
    return acc + qty * price;
  }, 0);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newClient = {
      client,
      items,
      total,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    };

       if (onSave) onSave(newQuote)

    // obtener lo que ya existe
    const existing = JSON.parse(localStorage.getItem("quotes")) || [];

    // agregar nuevo
    const updated = [...existing, newClient];

    localStorage.setItem("quotes", JSON.stringify(updated));

    setClient("");
    setItems([{ description: "", quantity: "1", price: "0" }]);
  };

  useEffect(() => {
    const getClient = JSON.parse(localStorage.getItem("clients"));
    setClient(getClient)
    console.log("Get Clients", getClient);
  }, [])

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h1 className="form-title">Crear Cotización</h1>

      {/* Cliente */}
      <label htmlFor="options">
        Elige un cliente:
        <select id="options" name="options" placeholder="Seleccione un Cliente">
          {client.length !== 0 ? client.map((c, index) => (
            <option key={index} value={index}> {c.name}</option>
          )) : <option>No Hay Clientes Guardados</option>} 
        </select>
      </label>

      <h2 className="items-title">Items</h2>

      {/* Items */}
      {items.map((item, index) => (
        <div key={index} className="item-row">
          <input
            className="input-text"
            placeholder="Articulo"
            value={item.description}
            onChange={(e) =>
              handleItemChange(index, "description", e.target.value)
            }
          />

          <input
            className="input-number"
            type="number"
            value={item.quantity}
            onChange={(e) =>
              handleItemChange(index, "quantity", e.target.value)
            }
          />

          <input
            className="input-number"
            type="number"
            value={item.price}
            onChange={(e) =>
              handleItemChange(index, "price", e.target.value)
            }
          />
        </div>
      ))}

      {/* Botón agregar */}
      <button type="button" className="add-btn" onClick={addItem}>
        + Agregar ítem
      </button>

      {/* Total */}
      <h2 className="total">Total: ${total}</h2>

      {/* Guardar */}
      <button type="submit" className="submit-btn">
        Guardar
      </button>
    </form>
  );
};

export { FormQuote };