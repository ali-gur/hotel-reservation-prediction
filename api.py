from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
from config.paths_config import MODEL_OUTPUT_PATH

app = Flask(__name__)
CORS(app)

try:
    loaded_model = joblib.load(MODEL_OUTPUT_PATH)
    print("Model loaded successfully")
except Exception as e:
    loaded_model = None
    print(f"Model load failed: {e}")

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        
        # Extract features from request
        lead_time = int(data.get('lead_time', 0))
        no_of_special_request = int(data.get('no_of_special_request', 0))
        avg_price_per_room = float(data.get('avg_price_per_room', 0))
        arrival_month = int(data.get('arrival_month', 1))
        arrival_date = int(data.get('arrival_date', 1))
        market_segment_type = int(data.get('market_segment_type', 0))
        no_of_week_nights = int(data.get('no_of_week_nights', 0))
        no_of_weekend_nights = int(data.get('no_of_weekend_nights', 0))
        type_of_meal_plan = int(data.get('type_of_meal_plan', 0))
        room_type_reserved = int(data.get('room_type_reserved', 0))

        # Create feature array
        features = np.array([[
            lead_time, no_of_special_request, avg_price_per_room, 
            arrival_month, arrival_date, market_segment_type, 
            no_of_week_nights, no_of_weekend_nights, 
            type_of_meal_plan, room_type_reserved
        ]])

        if loaded_model is None:
            return jsonify({'error': 'Model not available'}), 500

        # Make prediction
        prediction = loaded_model.predict(features)[0]
        
        return jsonify({
            'prediction': int(prediction),
            'message': 'Prediction successful'
        })

    except Exception as e:
        return jsonify({'error': f'Prediction failed: {str(e)}'}), 500

@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'healthy', 'model_loaded': loaded_model is not None})

if __name__ == "__main__":
    import os
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=True) 