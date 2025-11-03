import React, { useState } from "react";
import bgImage from "../assets/reservetable.jpg"; // Add your image here

const Reservation = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    people: "",
    selectedTable: null,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleTableSelect = (tableNumber) => {
    setFormData((prev) => ({
      ...prev,
      selectedTable: tableNumber,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.selectedTable) {
      alert("Please select a table before submitting.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/reserve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.name,
          email: formData.email,
          phoneNumber: formData.phone,
          reservationDate: formData.date,
          timeSlot: formData.time,
          numberOfPeople: parseInt(formData.people),
          tableNumber: formData.selectedTable,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setSubmitted(true);
        console.log("Reservation:", data.reservation);
      } else {
        alert(data.message || "Reservation failed");
      }
    } catch (error) {
      console.error("Reservation error:", error);
      alert("Something went wrong.");
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      people: "",
      selectedTable: null,
    });
    setSubmitted(false);
  };

  return (
    <section
      className="min-h-screen bg-cover bg-center py-16 px-6"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundAttachment: "fixed",
        backgroundBlendMode: "overlay",
      }}
    >
      <div className="max-w-2xl mx-auto bg-white/90 p-8 rounded-xl shadow-2xl">
        <h2 className="text-3xl font-bold text-center mb-6 text-red-600">
          📅 Reserve Your Table
        </h2>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 rounded border"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 rounded border"
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="w-full p-3 rounded border"
              required
            />

            <div className="flex gap-4">
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-1/2 p-3 rounded border"
                required
              />
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="w-1/2 p-3 rounded border"
                required
              />
            </div>

            <input
              type="number"
              name="people"
              placeholder="No. of People"
              value={formData.people}
              onChange={handleChange}
              className="w-full p-3 rounded border"
              min="1"
              required
            />

            <div>
              <h4 className="font-semibold text-gray-800 mb-2 text-center text-2xl">
                🪑 Select a Table
              </h4>
              <div className="grid grid-cols-4 gap-3 mb-4">
                {[...Array(12)].map((_, index) => {
                  const tableNumber = index + 1;
                  const isSelected = formData.selectedTable === tableNumber;

                  return (
                    <button
                      key={tableNumber}
                      type="button"
                      onClick={() => handleTableSelect(tableNumber)}
                      className={`p-4 border rounded text-sm font-bold transition ${
                        isSelected
                          ? "bg-red-500 text-white border-red-600"
                          : "bg-white hover:bg-yellow-100"
                      }`}
                    >
                      Table {tableNumber}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              className="bg-red-500 text-white w-full p-3 rounded hover:bg-red-600 transition"
            >
              Reserve Now
            </button>
          </form>
        ) : (
          <div className="bg-green-100 p-6 text-center rounded-lg shadow">
            <h3 className="text-xl font-semibold text-green-700 mb-2">
              ✅ Reservation Successful!
            </h3>
            <p>
              Thank you, <strong>{formData.name}</strong>! You have reserved{" "}
              <strong>Table {formData.selectedTable}</strong> on{" "}
              <strong>{formData.date}</strong> at <strong>{formData.time}</strong>.
            </p>
            <button
              onClick={handleReset}
              className="mt-4 bg-yellow-400 text-red-700 px-6 py-2 rounded hover:bg-yellow-500 transition"
            >
              Make Another Reservation
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Reservation;
