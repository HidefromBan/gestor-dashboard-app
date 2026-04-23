import { useState } from "react";
import { FormQuote } from "./FormQuote.jsx";
import { QuoteModal } from "./QuoteModal.jsx";
import "./quoteparent.css";

const QuoteParent = () => {
  const [quotes, setQuotes] = useState([]);
  const [selectedQuote, setSelectedQuote] = useState(null);



  
  const handleSaveQuote = (newQuote) => {
    setQuotes((prev) => [...prev, newQuote]);
  };

  return (
    <div className="quote-parent">
      <FormQuote onSave={handleSaveQuote} />

      <h2 className="section-title">Lista de Cotizaciones</h2>

      <div className="table-container">
        <table className="quotes-table">
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Total</th>
              <th>Items</th>
            </tr>
          </thead>

          <tbody>
            {quotes.map((q, index) => (
              <tr
                key={index}
                className="table-row"
                onClick={() => setSelectedQuote(q)}
              >
                <td>{q.client}</td>
                <td className="price">${q.total}</td>
                <td>{q.items.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedQuote && (
        <QuoteModal
          quote={selectedQuote}
          onClose={() => setSelectedQuote(null)}
        />
      )}
    </div>
  );
};

export { QuoteParent };