// AI Suggestion Chatbot Engine & UI Controller

document.addEventListener('DOMContentLoaded', () => {
  initChatbot();
});

const chatbotResponses = {
  greetings: [
    "Hello! Welcome to The New Banana Leaf Hotel. 🍃 How can I help satisfy your cravings today?",
    "Vanakkam! 🙏 I am Leafy, your South Indian culinary guide. What are you in the mood for?",
    "Hey there! Ready to explore the authentic tastes of South India? Ask me for recommendations!"
  ],
  default: "I'm not sure about that combination, but you can never go wrong with our signature **Ghee Roast Dosa** or a traditional **Andhra Meals Thali**! 🍛 Ask me for breakfast, lunch, spicy or sweet dishes!",
  timings: "We are open daily from **7:00 AM to 11:00 PM**. 🕒 Breakfast: 7am-11am | Lunch: 12pm-4pm | Dinner: 7pm-11pm.",
  contact: "You can reach us at **+91 98765 43210** or book a table directly on our website! We are located at 12 Green Leaf Avenue, Bangalore. 📍",
  
  moods: {
    happy: "That's awesome! Celebrate your good vibes with our grand **Royal South Indian Thali** and a bowl of rich **Saffron Payasam**! 🌟🍛",
    tired: "Feeling drained? A hot, steaming plate of **Sambar Vada** paired with our premium **Filter Coffee** will recharge you instantly! ☕️⚡️",
    celebratory: "Time to celebrate! We recommend our chef-special **Ghee Roast Dosa** and crispy **Chicken Fry** (or Gobi 65 for veg)! 🥳🍗",
    cozy: "For a cozy vibe, try our piping hot **Pepper Rasam Rice** and crispy **Onion Pakodas**. Comfort food at its finest! 🍲🌧️"
  },

  categories: {
    breakfast: "For a perfect morning, try our **Idli-Vada Combo**, **Ghee Roast Masala Dosa**, or fluffy **Rava Khara Bhath**! 🥞",
    lunch: "For lunch, we highly recommend our full **Andhra Veg Meals** served on a fresh banana leaf, or our fragrant **Hydrabadi Veg/Chicken Biryani**! 🍛",
    dinner: "For dinner, go for our flaky **Malabar Parotta with Korma**, **Kothu Parotta**, or light **Set Dosa**! 🫓"
  },

  taste: {
    spicy: "Looking for some heat? You should definitely try our fiery **Andhra Meals**, spicy **Chicken Pepper Dry**, or **Guntur Chilli Dosa**! 🔥🥵",
    nonSpicy: "Prefer it mild? Enjoy our rich **Curd Rice**, cream-filled **Ghee Dosa**, or comforting **Lemon Rice**! 🥛🍃",
    sweet: "Indulge your sweet tooth with our legendary **Elaneer Payasam** (tender coconut pudding) or hot **Sarkarai Pongal**! 🍯"
  }
};

function initChatbot() {
  const chatbotToggle = document.getElementById('chatbot-toggle');
  const chatbotWindow = document.getElementById('chatbot-window');
  const chatbotClose = document.getElementById('chatbot-close');
  const chatbotForm = document.getElementById('chatbot-form');
  const chatbotInput = document.getElementById('chatbot-input');
  const chatMessages = document.getElementById('chat-messages');
  const voiceBtn = document.getElementById('chatbot-voice-btn');
  const quickReplies = document.querySelectorAll('.quick-reply-btn');

  if (!chatbotToggle || !chatbotWindow) return;

  // Toggle Chat Window
  chatbotToggle.addEventListener('click', () => {
    chatbotWindow.classList.toggle('hidden');
    chatbotWindow.classList.toggle('flex');
    chatbotToggle.classList.add('scale-0'); // Hide floating button when open
    setTimeout(() => {
      // Scroll to bottom
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 100);
  });

  chatbotClose.addEventListener('click', () => {
    chatbotWindow.classList.add('hidden');
    chatbotWindow.classList.remove('flex');
    chatbotToggle.classList.remove('scale-0'); // Show floating button when closed
  });

  // Handle Form Submission
  chatbotForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = chatbotInput.value.trim();
    if (!query) return;

    handleUserMessage(query);
    chatbotInput.value = '';
  });

  // Handle Quick Replies
  quickReplies.forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-reply');
      handleUserMessage(text);
    });
  });

  // Speech Recognition (Voice Typing)
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-IN'; // Indian English
    recognition.interimResults = false;

    recognition.onstart = () => {
      voiceBtn.innerHTML = '<i class="fas fa-microphone text-red-500 animate-pulse"></i>';
      chatbotInput.placeholder = "Listening...";
    };

    recognition.onerror = (e) => {
      console.error(e);
      voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
      chatbotInput.placeholder = "Voice failed. Type here...";
    };

    recognition.onend = () => {
      voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
      chatbotInput.placeholder = "Ask about dishes, timings...";
    };

    recognition.onresult = (event) => {
      const resultText = event.results[0][0].transcript;
      chatbotInput.value = resultText;
      handleUserMessage(resultText);
    };

    voiceBtn.addEventListener('click', () => {
      try {
        recognition.start();
      } catch (err) {
        recognition.stop();
      }
    });
  } else {
    // Hide voice button if browser doesn't support Web Speech API
    voiceBtn.classList.add('hidden');
  }

  // Initial welcome message if chat is empty
  if (chatMessages.children.length <= 1) {
    showBotMessage("Vanakkam! 🙏 I am Leafy, your culinary guide for The New Banana Leaf Hotel. How can I serve you? Feel free to ask me for recommendations based on your mood, cravings, or timings!");
  }
}

function handleUserMessage(message) {
  // Append user message
  appendMessage(message, 'user');
  showTypingIndicator();

  // Process response
  setTimeout(() => {
    hideTypingIndicator();
    const botResponse = getBotResponse(message);
    appendMessage(botResponse, 'bot');
  }, 1200);
}

function appendMessage(text, sender) {
  const chatMessages = document.getElementById('chat-messages');
  if (!chatMessages) return;

  const wrapper = document.createElement('div');
  wrapper.className = `flex ${sender === 'user' ? 'justify-end' : 'justify-start'} mb-3`;

  const bubble = document.createElement('div');
  bubble.className = `max-w-[80%] px-4 py-2.5 shadow-md text-sm ${
    sender === 'user' ? 'chat-bubble-user' : 'chat-bubble-bot'
  }`;
  
  // Parse markdown-like bold **text** to HTML tags for better representation
  let formattedText = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');

  bubble.innerHTML = formattedText;
  wrapper.appendChild(bubble);
  chatMessages.appendChild(wrapper);

  // Scroll to bottom
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
  const chatMessages = document.getElementById('chat-messages');
  if (!chatMessages) return;

  const indicator = document.createElement('div');
  indicator.id = 'chatbot-typing-indicator';
  indicator.className = 'flex justify-start mb-3';
  indicator.innerHTML = `
    <div class="chat-bubble-bot px-4 py-3 flex items-center space-x-1">
      <span class="w-1.5 h-1.5 bg-leafGreen rounded-full animate-bounce" style="animation-delay: 0.1s"></span>
      <span class="w-1.5 h-1.5 bg-leafGreen rounded-full animate-bounce" style="animation-delay: 0.2s"></span>
      <span class="w-1.5 h-1.5 bg-leafGreen rounded-full animate-bounce" style="animation-delay: 0.3s"></span>
    </div>
  `;
  chatMessages.appendChild(indicator);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTypingIndicator() {
  const indicator = document.getElementById('chatbot-typing-indicator');
  if (indicator) {
    indicator.remove();
  }
}

function showBotMessage(text) {
  appendMessage(text, 'bot');
}

function getBotResponse(input) {
  const query = input.toLowerCase();

  // Greetings check
  if (query.match(/\b(hi|hello|hey|vanakkam|namaste|greetings)\b/)) {
    return chatbotResponses.greetings[Math.floor(Math.random() * chatbotResponses.greetings.length)];
  }

  // Timings check
  if (query.match(/\b(time|timing|hours|open|close|schedule|days)\b/)) {
    return chatbotResponses.timings;
  }

  // Contact / booking check
  if (query.match(/\b(contact|phone|call|address|location|where|map|book|reserve|table)\b/)) {
    return chatbotResponses.contact;
  }

  // Spicy check
  if (query.match(/\b(spicy|hot|chili|guntur|pepper|fiery|fry|masala|spices)\b/)) {
    return chatbotResponses.taste.spicy;
  }

  // Non-spicy / mild check
  if (query.match(/\b(non-spicy|non spicy|mild|plain|curd|sweet|lemon|lassi|rice|sugar)\b/)) {
    if (query.includes('sweet') || query.includes('sugar') || query.includes('dessert')) {
      return chatbotResponses.taste.sweet;
    }
    return chatbotResponses.taste.nonSpicy;
  }

  // Sweet check
  if (query.match(/\b(sweet|dessert|payasam|halwa|pongal|icecream|shake)\b/)) {
    return chatbotResponses.taste.sweet;
  }

  // Breakfast check
  if (query.match(/\b(breakfast|morning|tiffin|idli|dosa|vada|bhath|poori)\b/)) {
    return chatbotResponses.categories.breakfast;
  }

  // Lunch check
  if (query.match(/\b(lunch|afternoon|meals|rice|sambar|thali|biryani|pulao)\b/)) {
    return chatbotResponses.categories.lunch;
  }

  // Dinner check
  if (query.match(/\b(dinner|night|evening|parotta|chapati|roti|korma|curry)\b/)) {
    return chatbotResponses.categories.dinner;
  }

  // Mood checks
  if (query.includes('happy') || query.includes('great') || query.includes('good') || query.includes('excited')) {
    return chatbotResponses.moods.happy;
  }
  if (query.includes('tired') || query.includes('sad') || query.includes('exhausted') || query.includes('lazy') || query.includes('low')) {
    return chatbotResponses.moods.tired;
  }
  if (query.includes('party') || query.includes('celebrate') || query.includes('birthday') || query.includes('anniversary')) {
    return chatbotResponses.moods.celebrary || chatbotResponses.moods.celebratory;
  }
  if (query.includes('cozy') || query.includes('rain') || query.includes('cold') || query.includes('winter') || query.includes('warm')) {
    return chatbotResponses.moods.cozy;
  }

  // Specific item query fallback
  if (query.includes('menu')) {
    return "Check out our dynamic **Menu Page**! We have categories for Breakfast, Lunch, Dinner, South Indian Specials, and more! Click the 'Explore Menu' button on our home page.";
  }

  return chatbotResponses.default;
}
