let calorieTarget = 0;
let totalCalories = 0;

function calculateGoal() {
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value);
  const age = parseFloat(document.getElementById("age").value);
  const gender = document.getElementById("gender").value;
  const activity = parseFloat(document.getElementById("activity").value);
  const goal = document.getElementById("goal").value;

  let bmr = gender === "male"
    ? 10 * weight + 6.25 * height - 5 * age + 5
    : 10 * weight + 6.25 * height - 5 * age - 161;

  let tdee = bmr * activity;

  if (goal === "lose") tdee -= 500;
  else if (goal === "gain") tdee += 500;

  calorieTarget = Math.round(tdee);
  document.getElementById("calorie-goal").textContent =
    `Your daily calorie goal is ${calorieTarget} kcal.`;
}

function addMeal() {
  const name = document.getElementById("meal-name").value;
  const calories = parseFloat(document.getElementById("meal-calories").value);

  if (!name || isNaN(calories)) return;

  const li = document.createElement("li");
  li.textContent = `${name} - ${calories} kcal`;
  document.getElementById("meal-list").appendChild(li);

  totalCalories += calories;
  document.getElementById("total-calories").textContent =
    `Total consumed: ${totalCalories} kcal`;

  if (calorieTarget) {
    const diff = calorieTarget - totalCalories;
    const status = diff > 0
      ? `You can still eat ${diff} kcal today.`
      : `You've exceeded your goal by ${Math.abs(diff)} kcal.`;
    document.getElementById("total-calories").textContent += `\n${status}`;
  }

  document.getElementById("meal-name").value = "";
  document.getElementById("meal-calories").value = "";
}
// === Chatbot Logic ===
const chatBtn = document.getElementById('chat-btn');
const chatWindow = document.getElementById('chat-window');
const sendBtn = document.getElementById('send-btn');
const userInput = document.getElementById('user-input');
const chatBody = document.getElementById('chat-body');

chatBtn.addEventListener('click', () => {
  chatWindow.style.display = chatWindow.style.display === 'flex' ? 'none' : 'flex';
});

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendMessage();
});

function sendMessage() {
  const msg = userInput.value.trim();
  if (!msg) return;
  appendMessage(msg, 'user');
  userInput.value = '';
  setTimeout(() => botReply(msg), 600);
}

function appendMessage(message, sender) {
  const msgDiv = document.createElement('div');
  msgDiv.classList.add('chat-message', sender === 'user' ? 'user-msg' : 'bot-msg');
  msgDiv.textContent = message;
  chatBody.appendChild(msgDiv);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function botReply(input) {
  let response = "I'm not sure I understand. Try asking about calories or foods.";

  const lower = input.toLowerCase();
  if (lower.includes('apple')) {
    response = "🍎 A medium apple has about 95 calories.";
  } else if (lower.includes('banana')) {
    response = "🍌 A banana has around 105 calories.";
  } else if (lower.includes('track')) {
    response = "You can log meals in your tracker to see your daily calories.";
  } else if (lower.includes('hello') || lower.includes('hi')) {
    response = "Hey there! 👋 How can I help with your calorie goals?";
  } else if (lower.includes('thank')) {
    response = "You're welcome! 😊 Keep it up!";
  }

  appendMessage(response, 'bot');
}
// ai
document.getElementById('mealForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const goal = document.getElementById('goal').value;
  const calories = parseInt(document.getElementById('calories').value);
  
  let mealPlan = generateMealPlan(goal, calories);
  document.getElementById('mealPlan').innerHTML = mealPlan;
});

function generateMealPlan(goal, calories) {
  let plan = "";

  if (goal === "lose") {
    plan = `
      <h3>Recommended Meals (Lose Weight)</h3>
      <ul>
        <li>Breakfast: Greek Yogurt + Berries (${Math.round(calories*0.25)} kcal)</li>
        <li>Lunch: Grilled Chicken + Veggies (${Math.round(calories*0.35)} kcal)</li>
        <li>Dinner: Soup + Salad (${Math.round(calories*0.25)} kcal)</li>
        <li>Snacks: Nuts or Fruits (${Math.round(calories*0.15)} kcal)</li>
      </ul>
    `;
  } else if (goal === "maintain") {
    plan = `
      <h3>Recommended Meals (Maintain Weight)</h3>
      <ul>
        <li>Breakfast: Oats + Milk (${Math.round(calories*0.25)} kcal)</li>
        <li>Lunch: Rice + Chicken + Vegetables (${Math.round(calories*0.35)} kcal)</li>
        <li>Dinner: Pasta + Salad (${Math.round(calories*0.25)} kcal)</li>
        <li>Snacks: Fruits or Smoothie (${Math.round(calories*0.15)} kcal)</li>
      </ul>
    `;
  } else {
    plan = `
      <h3>Recommended Meals (Gain Weight)</h3>
      <ul>
        <li>Breakfast: Peanut Butter Toast + Milk (${Math.round(calories*0.25)} kcal)</li>
        <li>Lunch: Rice + Paneer/Chicken + Curry (${Math.round(calories*0.35)} kcal)</li>
        <li>Dinner: Pasta + Cheese (${Math.round(calories*0.25)} kcal)</li>
        <li>Snacks: Nuts + Smoothie (${Math.round(calories*0.15)} kcal)</li>
      </ul>
    `;
  }

  return plan;
}

