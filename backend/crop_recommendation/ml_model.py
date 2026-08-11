import os
import joblib
import pandas as pd


BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

MODEL_PATH = os.path.join(
    BASE_DIR,
    "..",
    "ml_models",
    "crop_recommendation_model.pkl"
)

model = joblib.load(MODEL_PATH)


def recommend_crop(N, P, K, temperature, humidity, ph, rainfall):

    data = pd.DataFrame([{
        "N": N,
        "P": P,
        "K": K,
        "temperature": temperature,
        "humidity": humidity,
        "ph": ph,
        "rainfall": rainfall
    }])

    prediction = model.predict(data)

    return prediction[0]