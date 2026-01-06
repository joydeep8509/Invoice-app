import styles from '../styles/invoice.module.css';

export async function getServerSideProps() {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos/1');
  const data = await res.json();

  return {
    props: {
      invoice: {
        invoiceNumber: 'INV-2026-001',
        userId: data.userId,
        clientName: 'Acme Corporation',
        date: 'January 5, 2026',
        amount: 12345,
        description: data.title,
      }
    }
  };
}

export default function InvoicePage({ invoice }) {

  function handlePrint() {
    const copiesSelect = document.getElementById('copies');
    const copies = Number(copiesSelect.value);

    const printArea = document.querySelector(`.${styles.printArea}`);
    const invoiceNode = printArea.children[0];

    const originalHTML = printArea.innerHTML;

    for (let i = 1; i < copies; i++) {
      printArea.appendChild(invoiceNode.cloneNode(true));
    }

    window.print();

    printArea.innerHTML = originalHTML;
  }

  return (
    <div className={styles.page}>



      {/* PRINT AREA */}
      <div className={styles.printArea}>
        <div className={styles.invoice}>
          <h1>INVOICE</h1>

          <p><strong>Invoice No:</strong> {invoice.invoiceNumber}</p>
          <p><strong>userId:</strong> {invoice.userId}</p>
          <p><strong>Client:</strong> {invoice.clientName}</p>
          <p><strong>Date:</strong> {invoice.date}</p>
          <p><strong>Description:</strong> {invoice.description}</p>

          <p className={styles.total}>
            Total: ₨ {invoice.amount}
          </p>

          <div className={styles.footer}>
            <p><strong>Thank you for your business! For any queries contact @Joydeep</strong></p>
          </div>
        </div>
      </div>
            {/* CONTROLS */}
      <div className={styles.controls}>
        <label htmlFor="copies">Copies:</label>

        <select id="copies" defaultValue="1">
          <option value="1">1 Copy</option>
          <option value="2">2 Copies</option>
          <option value="3">3 Copies</option>
        </select>

        <button onClick={handlePrint}>
          Print Invoice
        </button>
      </div>

    </div>
  );
}
