fetch("http://localhost:5000/predict", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ time, age, income, internet, gender })
})
.then(res => res.json())
.then(data => {
  loading.style.display = 'none';
  result.style.display = 'block';
  result.innerHTML = data.prediction === 1 
    ? "✅ User is <span class='success'>Likely to Click</span> on the Ad."
    : "❌ User is <span class='fail'>Unlikely to Click</span> on the Ad.";
});