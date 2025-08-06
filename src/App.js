import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Hotel, 
  TrendingUp, 
  CheckCircle, 
  XCircle,
  Loader2
} from 'lucide-react';
import axios from 'axios';

const App = () => {
  const [formData, setFormData] = useState({
    lead_time: '',
    no_of_special_request: '',
    avg_price_per_room: '',
    arrival_month: '',
    arrival_date: '',
    market_segment_type: '',
    no_of_week_nights: '',
    no_of_weekend_nights: '',
    type_of_meal_plan: '',
    room_type_reserved: ''
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setPrediction(null);

    try {
      const response = await axios.post('/predict', formData);
      setPrediction(response.data.prediction);
    } catch (err) {
      setError('Failed to get prediction. Please try again.');
      console.error('Prediction error:', err);
    } finally {
      setLoading(false);
    }
  };

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const marketSegments = [
    { value: '0', label: 'Aviation' },
    { value: '1', label: 'Complimentary' },
    { value: '2', label: 'Corporate' },
    { value: '3', label: 'Offline' },
    { value: '4', label: 'Online' }
  ];

  const mealPlans = [
    { value: '0', label: 'Meal Plan 1' },
    { value: '1', label: 'Meal Plan 2' },
    { value: '2', label: 'Meal Plan 3' },
    { value: '3', label: 'Not Selected' }
  ];

  const roomTypes = [
    { value: '0', label: 'Room Type 1' },
    { value: '1', label: 'Room Type 2' },
    { value: '2', label: 'Room Type 3' },
    { value: '3', label: 'Room Type 4' },
    { value: '4', label: 'Room Type 5' },
    { value: '5', label: 'Room Type 6' },
    { value: '6', label: 'Room Type 7' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center mb-4">
            <Hotel className="w-12 h-12 text-blue-600 mr-3" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Hotel Reservation Predictor
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            AI-powered analysis to predict hotel reservation cancellations
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="card"
          >
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
              <TrendingUp className="w-6 h-6 mr-2 text-blue-600" />
              Reservation Details
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Lead Time */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Lead Time (days)
                </label>
                <input
                  type="number"
                  name="lead_time"
                  value={formData.lead_time}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="Enter lead time"
                  required
                />
              </div>

              {/* Special Requests */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Special Requests
                </label>
                <input
                  type="number"
                  name="no_of_special_request"
                  value={formData.no_of_special_request}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="Number of special requests"
                  required
                />
              </div>

              {/* Average Price */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Average Price per Room
                </label>
                <input
                  type="number"
                  name="avg_price_per_room"
                  value={formData.avg_price_per_room}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="Enter average price"
                  step="0.01"
                  required
                />
              </div>

              {/* Arrival Details */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Arrival Month
                  </label>
                  <select
                    name="arrival_month"
                    value={formData.arrival_month}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  >
                    <option value="">Select month</option>
                    {months.map((month, index) => (
                      <option key={index + 1} value={index + 1}>
                        {month}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Arrival Date
                  </label>
                  <select
                    name="arrival_date"
                    value={formData.arrival_date}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  >
                    <option value="">Select date</option>
                    {Array.from({ length: 31 }, (_, i) => i + 1).map(date => (
                      <option key={date} value={date}>{date}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Market Segment */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Market Segment
                </label>
                <select
                  name="market_segment_type"
                  value={formData.market_segment_type}
                  onChange={handleInputChange}
                  className="input-field"
                  required
                >
                  <option value="">Select market segment</option>
                  {marketSegments.map(segment => (
                    <option key={segment.value} value={segment.value}>
                      {segment.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Nights */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Week Nights
                  </label>
                  <input
                    type="number"
                    name="no_of_week_nights"
                    value={formData.no_of_week_nights}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="Number of week nights"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Weekend Nights
                  </label>
                  <input
                    type="number"
                    name="no_of_weekend_nights"
                    value={formData.no_of_weekend_nights}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="Number of weekend nights"
                    required
                  />
                </div>
              </div>

              {/* Meal Plan */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Meal Plan
                </label>
                <select
                  name="type_of_meal_plan"
                  value={formData.type_of_meal_plan}
                  onChange={handleInputChange}
                  className="input-field"
                  required
                >
                  <option value="">Select meal plan</option>
                  {mealPlans.map(plan => (
                    <option key={plan.value} value={plan.value}>
                      {plan.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Room Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Room Type
                </label>
                <select
                  name="room_type_reserved"
                  value={formData.room_type_reserved}
                  onChange={handleInputChange}
                  className="input-field"
                  required
                >
                  <option value="">Select room type</option>
                  {roomTypes.map(room => (
                    <option key={room.value} value={room.value}>
                      {room.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <TrendingUp className="w-5 h-5 mr-2" />
                    Predict Reservation
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Results Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="card"
          >
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
              <CheckCircle className="w-6 h-6 mr-2 text-green-600" />
              Prediction Results
            </h2>

            <AnimatePresence>
              {loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center justify-center py-12"
                >
                  <div className="text-center">
                    <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
                    <p className="text-gray-600">Analyzing reservation data...</p>
                  </div>
                </motion.div>
              )}

              {error && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4"
                >
                  <div className="flex items-center">
                    <XCircle className="w-5 h-5 text-red-600 mr-2" />
                    <p className="text-red-800">{error}</p>
                  </div>
                </motion.div>
              )}

              {prediction !== null && !loading && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center"
                >
                  <div className={`p-6 rounded-lg ${
                    prediction === 1 
                      ? 'bg-green-50 border border-green-200' 
                      : 'bg-red-50 border border-red-200'
                  }`}>
                    {prediction === 1 ? (
                      <div className="flex items-center justify-center mb-4">
                        <CheckCircle className="w-12 h-12 text-green-600 mr-3" />
                        <div>
                          <h3 className="text-xl font-semibold text-green-800">
                            Reservation Confirmed
                          </h3>
                          <p className="text-green-600">
                            The customer is likely to keep their reservation
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center mb-4">
                        <XCircle className="w-12 h-12 text-red-600 mr-3" />
                        <div>
                          <h3 className="text-xl font-semibold text-red-800">
                            Cancellation Predicted
                          </h3>
                          <p className="text-red-600">
                            The customer is likely to cancel their reservation
                          </p>
                        </div>
                      </div>
                    )}
                    
                    <div className="mt-4 p-4 bg-white rounded-lg">
                      <h4 className="font-medium text-gray-800 mb-2">Confidence Factors:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Lead time analysis</li>
                        <li>• Price sensitivity</li>
                        <li>• Booking patterns</li>
                        <li>• Customer preferences</li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}

              {prediction === null && !loading && !error && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12 text-gray-500"
                >
                  <Hotel className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-lg">Fill out the form to get your prediction</p>
                  <p className="text-sm mt-2">Our AI will analyze the reservation details</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12 text-gray-500"
        >
          <p>Powered by Machine Learning • Hotel Reservation Analysis</p>
        </motion.div>
      </div>
    </div>
  );
};

export default App; 