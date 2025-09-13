import React, { useState } from "react";
import "./App.css";

// List of 10 plans
const plans = [
  { id: 1, name: "Basic", quota: 50, price: 399, details: "Good for beginners who need small storage." },
  { id: 2, name: "Starter", quota: 100, price: 699, details: "Perfect for personal use with extra storage." },
  { id: 3, name: "Standard", quota: 150, price: 899, details: "Balanced plan with enough storage for regular users." },
  { id: 4, name: "Pro", quota: 250, price: 1299, details: "Great for professionals with higher storage needs." },
  { id: 5, name: "Premium", quota: 500, price: 1999, details: "High storage for small teams and startups." },
  { id: 6, name: "Business", quota: 800, price: 2999, details: "Designed for businesses with larger needs." },
  { id: 7, name: "Enterprise", quota: 1200, price: 3999, details: "Enterprise-level storage for growing companies." },
  { id: 8, name: "Elite", quota: 2000, price: 5999, details: "Best for enterprises with very high requirements." },
  { id: 9, name: "Ultra", quota: 3000, price: 7999, details: "Ultra high storage for power users." },
  { id: 10, name: "Mega", quota: 5000, price: 9999, details: "Massive storage plan for big organizations." },
];

// Reusable card component
function PlanCard({ plan, expanded, onSubscribe, onToggleView }) {
  return (
    <div className="card">
      <h2>{plan.name}</h2>
      <p>{plan.quota} GB / month</p>
      <h3>₹{plan.price}</h3>

      <div className="button-group">
        <button onClick={() => onSubscribe(plan)}>Subscribe</button>
        <button className="view-btn" onClick={() => onToggleView(plan.id)}>
          {expanded ? "Hide" : "View"}
        </button>
      </div>

      {/* Show details only if this plan is expanded */}
      {expanded && (
        <div className="plan-details">
          <p>{plan.details}</p>
          <p><strong>Storage:</strong> {plan.quota} GB</p>
          <p><strong>Price:</strong> ₹{plan.price} / month</p>
        </div>
      )}
    </div>
  );
}

function App() {
  const [expandedPlanId, setExpandedPlanId] = useState(null);

  const handleSubscribe = (plan) => {
    alert(`✅ You subscribed to the ${plan.name} plan!`);
  };

  const handleToggleView = (id) => {
    setExpandedPlanId(expandedPlanId === id ? null : id);
  };

  return (
    <div className="App">
      <header>
        <h1>Choose Your Plan</h1>
        <p>Find the perfect plan for your needs 🚀</p>
      </header>

      <div className="plans-grid">
        {plans.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            expanded={expandedPlanId === plan.id}
            onSubscribe={handleSubscribe}
            onToggleView={handleToggleView}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
