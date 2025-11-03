import mongoose from 'mongoose';
import dotenv from 'dotenv';
import AutoIncrementFactory from 'mongoose-sequence'

dotenv.config(); // Load .env file

// Create a single connection using MONGO_URI
const connection = mongoose.createConnection(process.env.MONGO_URI, {
//   useNewUrlParser: true,
  
  dbName: 'test', // or your actual DB name
});

const AutoIncrement = AutoIncrementFactory(connection);

const userSchema = new mongoose.Schema({
  _id: Number, // make ID numeric
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true,
  },
  

}, { _id: false });

userSchema.plugin(AutoIncrement, { id: 'user_seq', inc_field: '_id' });

const User = connection.model('User', userSchema);

export default User;
