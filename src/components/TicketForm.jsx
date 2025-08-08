import { useState } from 'react';

function TicketForm({ onSubmit }) {
  const initialState = {
    title: '',
    description: '',
    priority: 'Low'
  };
  
  const [formData, setFormData] = useState(initialState);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple validation
    if (!formData.title.trim() || !formData.description.trim()) {
      alert('Please fill in all fields');
      return;
    }
    
    // Call the onSubmit prop with the form data
    onSubmit(formData);
    
    // Reset form after submission
    setFormData(initialState);
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData?.title}
          onChange={handleChange}
          placeholder="Enter ticket title"
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData?.description}
          onChange={handleChange}
          placeholder="Describe the issue"
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="priority">Priority</label>
        <select
          id="priority"
          name="priority"
          value={formData?.priority}
          onChange={handleChange}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>
      
      <button type="submit">Save Ticket</button>
    </form>
  );
}

export default TicketForm;
