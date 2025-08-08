function Ticket({ ticket }) {
  // Map priority to CSS class
  const priorityClass = `priority priority-${ticket.priority.toLowerCase()}`;
  
  // Function to truncate text if needed
  const truncateText = (text, maxLength = 100) => {
    if (text.length <= maxLength) return text;
    return `${text.substring(0, maxLength)}...`;
  };

  return (
    <div className="ticket">
      <div className="ticket-header">
        <h3 className="ticket-title">{ticket?.title}</h3>
        <span className={priorityClass}>{ticket?.priority}</span>
      </div>
      <div className="ticket-description">
        {truncateText(ticket?.description)}
      </div>
    </div>
  );
}

export default Ticket;
