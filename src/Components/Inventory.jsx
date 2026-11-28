import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import Stack from 'react-bootstrap/Stack';

import { useInventory } from '../hooks/useInventory.js';

function formatDate(value) {
  if (!value) return '—';

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Invalid date';

  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}


const Inventory = ({ onBack }) => {
  const { inventory, loading, error } = useInventory();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="container py-4">
      <h2 className="mb-3">Current Inventory Status</h2>
      <Stack gap={2} className="align-items-center" >
        <Table striped bordered hover responsive  style={{ width: 'max-content' }} >
        <thead>
            <tr>
            <th scope="col">SKU</th>
            <th scope="col">Item Name</th>
            <th scope="col">Quantity</th>
            <th scope="col">Created At</th>
            <th scope="col">Last Updated</th>
            </tr>
        </thead>
        <tbody>
            {inventory.inventory.map((item) => (
            <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.quantity}</td>
                <td>{formatDate(item.createdAt)}</td>
                <td>{formatDate(item.date)}</td>
            </tr>
            ))}
        </tbody>
        </Table>

        <Button variant="primary" className="mb-3" onClick={onBack}> ← Back to Home</Button>
        </Stack>

    </div>
  );
}

export default Inventory;