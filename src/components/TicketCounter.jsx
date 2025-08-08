function TicketCounter({ tickets }) {
  const openCount = (tickets || []).filter(ticket => 
    ticket?.status !== 'closed'
  ).length;
  
  return <div className="ticket-counter">You have {openCount} open tickets</div>;
}

export default TicketCounter;
