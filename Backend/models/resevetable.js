import mongoose from 'mongoose';
import dotenv from 'dotenv';
import AutoIncrementFactory from 'mongoose-sequence';

dotenv.config();

// Create a connection to MongoDB
const connection = mongoose.createConnection(process.env.MONGO_URI, {
  dbName: 'test', // replace with your DB name if different
});

const AutoIncrement = AutoIncrementFactory(connection);

// Define the reservation schema
const reserveTableSchema = new mongoose.Schema({
  _id: Number, // Auto-incremented numeric ID
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  phoneNumber: {
    type: String,
    required: true,
  },
  reservationDate: {
    type: String, // Format: "dd-mm-yyyy"
    required: true,
  },
  timeSlot: {
    type: String, // Format: "7:30 PM"
    required: true,
  },
  numberOfPeople: {
    type: Number,
    required: true,
    min: 1,
  },
  tableNumber: {
    type: Number,
    required: true,
    min: 1,
    max: 12,
  },
}, { _id: false });

// Apply auto-increment plugin
reserveTableSchema.plugin(AutoIncrement, {
  id: 'reservation_seq',
  inc_field: '_id',
});

// Create and export the model
const ReserveTable = connection.model('ReserveTable', reserveTableSchema);

export default ReserveTable;
