import Ticket from './Ticket';

function TicketList({ tickets }) {
  if (tickets?.length === 0) {
    return <div className="ticket-list">No tickets found. Create one!</div>;
  }

  return (
    <div className="ticket-list">
      {tickets.map((ticket) => (
        <Ticket key={ticket?.id} ticket={ticket} />
      ))}
    </div>
  );
}

export default TicketList;
