import joblib

# Load Model
model = joblib.load("models/authenticity_model.pkl")

# Test Text
text = ["This content was written naturally by a human"]

# Predict
prediction = model.predict(text)

if prediction[0] == 1:
    print("✅ Human Written")
else:
    print("🤖 AI Generated")