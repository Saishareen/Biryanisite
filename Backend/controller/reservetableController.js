// controllers/reserveTableController.js
import ReserveTable from '../models/resevetable.js';;

export const createReservation = async (req, res) => {
  const {
    fullName,
    email,
    phoneNumber,
    reservationDate,
    timeSlot,
    numberOfPeople,
    tableNumber,
  } = req.body;

  // Basic validation
  if (!fullName || !email || !phoneNumber || !reservationDate || !timeSlot || !numberOfPeople || !tableNumber) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  if (tableNumber < 1 || tableNumber > 12) {
    return res.status(400).json({ message: 'Table number must be between 1 and 12.' });
  }

  try {
    const newReservation = new ReserveTable({
      fullName,
      email,
      phoneNumber,
      reservationDate,
      timeSlot,
      numberOfPeople,
      tableNumber,
    });

    await newReservation.save();

    res.status(201).json({
      message: 'Reservation created successfully.',
      reservation: newReservation,
    });
  } catch (error) {
    console.error('Error saving reservation:', error);
    res.status(500).json({ message: 'Reservation failed.', error });
  }
};
