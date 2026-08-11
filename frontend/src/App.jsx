import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    N: 90,
    P: 42,
    K: 43,
    temperature: 20.87,
    humidity: 82.0,
    ph: 6.5,
    rainfall: 202.93,
  });

  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const recommendCrop = async () => {
    setLoading(true);
    setResult("");
    setError("");

    try {
      const response = await fetch("http://127.0.0.1:8000/api/predict/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          N: Number(formData.N),
          P: Number(formData.P),
          K: Number(formData.K),
          temperature: Number(formData.temperature),
          humidity: Number(formData.humidity),
          ph: Number(formData.ph),
          rainfall: Number(formData.rainfall),
        }),
      });

      const data = await response.json();

      if (data.success) {
        setResult(data.recommended_crop);
      } else {
        setError(data.error || "Prediction failed.");
      }
    } catch (err) {
      setError(
        "Unable to connect to Django backend. Make sure the backend server is running."
      );
    }

    setLoading(false);
  };

  return (
    <div className="app">
      <header>
        <div className="logo">🌾</div>
        <div>
          <h1>Agri-AI</h1>
          <p>Smart Precision Farming</p>
        </div>
      </header>

      <main>
        <section className="hero">
          <h2>Crop Recommendation System</h2>
          <p>
            Enter your soil and environmental conditions to get an
            AI-powered crop recommendation.
          </p>
        </section>

        <section className="card">
          <h3>🌱 Farm Conditions</h3>

          <div className="form-grid">
            <div className="input-group">
              <label>Nitrogen (N)</label>
              <input
                type="number"
                name="N"
                value={formData.N}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Phosphorus (P)</label>
              <input
                type="number"
                name="P"
                value={formData.P}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Potassium (K)</label>
              <input
                type="number"
                name="K"
                value={formData.K}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Temperature (°C)</label>
              <input
                type="number"
                step="0.01"
                name="temperature"
                value={formData.temperature}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Humidity (%)</label>
              <input
                type="number"
                step="0.01"
                name="humidity"
                value={formData.humidity}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Soil pH</label>
              <input
                type="number"
                step="0.01"
                name="ph"
                value={formData.ph}
                onChange={handleChange}
              />
            </div>

            <div className="input-group full">
              <label>Rainfall (mm)</label>
              <input
                type="number"
                step="0.01"
                name="rainfall"
                value={formData.rainfall}
                onChange={handleChange}
              />
            </div>
          </div>

          <button onClick={recommendCrop} disabled={loading}>
            {loading ? "Analyzing..." : "🌱 Recommend Crop"}
          </button>

          {result && (
            <div className="result">
              <span>Recommended Crop</span>
              <strong>{result.toUpperCase()}</strong>
              <p>AI analysis completed successfully.</p>
            </div>
          )}

          {error && <div className="error">{error}</div>}
        </section>
      </main>

      <footer>
        <p>Agri-AI Smart Precision Farming © 2026</p>
      </footer>
    </div>
  );
}

export default App;