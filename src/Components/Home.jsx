import Button from 'react-bootstrap/Button';
import Stack from 'react-bootstrap/Stack';

import Inventory from './Inventory.jsx';
import { useState } from 'react';
import '../App.css';
import reactLogo from '../assets/react.svg';
import viteLogo from '../assets/vite.svg';

const Home = () => {
  const [showInventory, setShowInventory] = useState(false);

  if (showInventory) {
    return <Inventory onBack={() => setShowInventory(false)} />;
  }

  return (
    <main className="container py-4">
            <h1 className="mb-3">Principles of Cloud Computing</h1>

            <Stack gap={3} className="align-items-center" >
            <div>
              <img src={reactLogo} alt="React" className="img-fluid mb-3" style={{ maxWidth: '100%', height: 'auto' }} />
              <img src={viteLogo} alt="Vite" className="img-fluid mb-3" style={{ maxWidth: '100%', height: 'auto' }} />
            </div>
            <p>This is the home page of the cloud-native application example.</p>
            <p>
              The application is built using a microservices architecture, with a React frontend,  a Node - Express API and a MySQL database.
              The frontend is built using React + Vite and Bootstrap, and the backend API is built using Express JS. 
            The frontend and the backend are two microservices to be containerized and deployed in a cloud environment.
            </p>

            <Button variant="primary" size="lg" onClick={() => setShowInventory(true)}> View inventory </Button>

            </Stack>
            

    </main>
  )
  }

export default Home;