import { useState } from 'react';
import TicketForm from './TicketForm';
import TicketList from './TicketList';
import SearchBar from './SearchBar';
import TicketCounter from './TicketCounter';

function TicketingApp() {
  const [tickets, setTickets] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Add a new ticket to the tickets state
  const addTicket = (newTicket) => {
    setTickets([...tickets, { 
      ...newTicket, 
      id: Date.now(), 
      status: 'open' // Add default status to all new tickets
    }]);
  };

  // Filter tickets based on search term
  const filteredTickets = tickets.filter((ticket) => {
    return (
      ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div className="container">
      <header className="app-header">
        <h1>Mini Ticketing App</h1>
        <TicketCounter tickets={tickets} />
      </header>
      
      <div className="flex-container">
        <div style={{ flex: '1' }}>
          <h2 className="section-title">Create New Ticket</h2>
          <TicketForm onSubmit={addTicket} />
        </div>
        
        <div style={{ flex: '2' }}>
          <h2 className="section-title">Tickets</h2>
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          <TicketList tickets={filteredTickets} />
        </div>
      </div>
    </div>
  );
}

export default TicketingApp;
