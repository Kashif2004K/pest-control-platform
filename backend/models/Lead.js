import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name field is required'],
    trim: true
  },
  phone: {
    type: String,
    required: [true, 'Phone number field is required'],
    trim: true
  },
  pestType: {
    type: String,
    required: [true, 'Pest type selection is required'],
    enum: ['termites', 'rodents', 'bedbugs', 'cockroaches'] // Validates allowed inputs
  },
  urgency: {
    type: String,
    enum: ['low', 'high'],
    default: 'low'
  },
  status: {
    type: String,
    enum: ['new', 'contacted', 'completed'],
    default: 'new' // Useful later for your CRM syncing tracking
  }
}, {
  timestamps: true // Automatically creates createdAt and updatedAt fields for us
});

const Lead = mongoose.model('Lead', leadSchema);
export default Lead;