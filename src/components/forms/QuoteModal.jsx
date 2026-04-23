const QuoteModal = ({ quote, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose}>
          ✖
        </button>

        <h2>Detalle de Cotización</h2>
        <p><strong>Cliente:</strong> {quote.client}</p>

        <table className="detail-table">
          <thead>
            <tr>
              <th>Descripción</th>
              <th>Cantidad</th>
              <th>Precio x unidad</th>
              <th>Precio total</th>
            </tr>
          </thead>

          <tbody>
            {quote.items.map((item, index) => {
              const totalItem =
                (parseFloat(item.quantity) || 0) *
                (parseFloat(item.price) || 0);

              return (
                <tr key={index}>
                  <td>{item.description}</td>
                  <td>{item.quantity}</td>
                  <td>${item.price}</td>
                  <td className="price">${totalItem}</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <h3 className="total">Total: ${quote.total}</h3>
      </div>
    </div>
  );
};

export { QuoteModal };