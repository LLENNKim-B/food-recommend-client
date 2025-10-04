import React, { useEffect, useState } from "react";
import axios from "axios";

const Rating = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedFood, setSelectedFood] = useState(null);
  const [newRating, setNewRating] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://127.0.0.1:8000/ratings");
      setData(res.data);
    } catch (err) {
      setError("Cannot fetch data from server");
    } finally {
      setLoading(false);
    }
  };

  const filteredData = data.filter((item) =>
    item.food_name?.toLowerCase().includes(search.toLowerCase())
  );

  const renderStars = (rating, clickable = false, onClick = () => {}) => {
    const validRating = Math.max(0, Math.min(5, rating || 0));
    return (
      <span className="text-yellow-400 text-xl flex gap-1">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className={i < validRating ? "cursor-pointer" : "cursor-pointer text-gray-300"}
            onClick={clickable ? () => onClick(i + 1) : undefined}
            role={clickable ? "button" : undefined}
            aria-label={clickable ? `Rate ${i + 1}` : undefined}
          >
            {i < validRating ? "★" : "☆"}
          </span>
        ))}
      </span>
    );
  };

  const handleAddRating = (food) => {
    setSelectedFood(food);
    setNewRating(0);
  };

  const handleSubmitRating = async () => {
    if (!selectedFood || !newRating) return;
    setSubmitting(true);
    try {
      await axios.post("http://127.0.0.1:8000/ratings", {
        food_id: selectedFood.food_id,
        rating: newRating,
      });
      setSelectedFood(null);
      setNewRating(0);
      fetchData();
    } catch (err) {
      alert("Failed to submit rating");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-4xl font-extrabold mb-8 text-center text-gradient bg-gradient-to-r from-blue-500 via-pink-400 to-yellow-400 bg-clip-text text-transparent">
        🍽️ Menu Ratings
      </h1>

      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="🔍 Search food..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        />
      </div>

      {loading ? (
        <div className="text-center mt-10 animate-pulse">Loading...</div>
      ) : error ? (
        <div className="text-center mt-10 text-red-500">{error}</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredData.length === 0 ? (
            <div className="col-span-full text-center text-gray-500">
              No results found
            </div>
          ) : (
            filteredData.map((item) => (
              <div
                key={item.food_id}
                className="bg-white p-6 rounded-2xl shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-300 flex flex-col items-center"
              >
                <h2 className="text-2xl font-bold mb-2 text-blue-600">{item.food_name}</h2>
                <p className="text-gray-500 mb-1">
                  Category: <span className="font-medium">{item.category || "N/A"}</span>
                </p>
                <p className="text-gray-500 mb-1">
                  Calories: <span className="font-medium">{item.calories || 0}</span>
                </p>
                <div className="mt-2 mb-4">{renderStars(item.rating)}</div>
                <button
                  className="mt-auto px-4 py-2 bg-gradient-to-r from-pink-400 to-yellow-400 text-white font-semibold rounded-lg shadow hover:from-yellow-400 hover:to-pink-400 transition"
                  onClick={() => handleAddRating(item)}
                >
                  + Add Rating
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {/* Modal for rating */}
      {selectedFood && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 shadow-xl w-full max-w-sm text-center relative">
            <button
              className="absolute top-3 right-4 text-gray-400 hover:text-red-400 text-2xl"
              onClick={() => setSelectedFood(null)}
              aria-label="Close"
            >
              ×
            </button>
            <h3 className="text-xl font-bold mb-4">{selectedFood.food_name}</h3>
            <div className="mb-4">
              {renderStars(newRating, true, setNewRating)}
            </div>
            <button
              className={`w-full py-2 rounded-lg font-semibold transition ${
                newRating
                  ? "bg-blue-500 text-white hover:bg-blue-600"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
              onClick={handleSubmitRating}
              disabled={!newRating || submitting}
            >
              {submitting ? "Submitting..." : "Submit Rating"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Rating;
