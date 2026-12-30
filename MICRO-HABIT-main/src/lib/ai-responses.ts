import { HabitData } from '@/hooks/useHabitStore';

const greetings = [
  "Hey sunshine! ☀️ Ready to crush today?",
  "Good to see you! 🌸 Let's make today count!",
  "You're back! 💪 Your habits missed you!",
  "Hello beautiful soul! 🦋 What a great day to grow!",
  "Hey friend! 🌿 Let's take care of you today!",
];

const motivations = [
  "You're doing amazing! Every small step counts 💚",
  "Remember: progress, not perfection! 🌟",
  "I believe in you more than you know! 🤗",
  "One day at a time, one habit at a time 🌱",
  "You showed up today, and that's already a win! 🎉",
];

const lowMoodResponses = [
  "I hear you, and it's okay to feel this way. 💙 You don't have to be strong all the time. Want to try a quick breathing exercise?",
  "Sending you the biggest virtual hug right now. 🤗 Remember, tough days don't last forever. How about we do something gentle together?",
  "Hey, it's perfectly fine to have off days. 🌧️ You're still worthy of love and kindness. Want to journal about how you're feeling?",
  "I'm right here with you. 💜 No judgment, just support. Sometimes just acknowledging how we feel is the bravest thing we can do.",
  "You're not alone in this. 🌻 Even on your hardest days, you matter so much. Want me to suggest something that might help?",
];

const waterReminders = [
  "Hey! 💧 Your body is asking for some water! Let's keep that hydration going!",
  "Water check! 🌊 Have you had a glass recently? Your future self will thank you!",
  "Psst... your cells are thirsty! 💦 Time for a sip!",
];

const exerciseMotivation = [
  "Your body loves movement! 🏃 Even a 5-minute stretch can change your whole mood!",
  "Exercise isn't punishment — it's a celebration of what your body can do! 💃",
  "Every step counts! 🚶 You don't need to run a marathon. Just move a little!",
];

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export function getGreeting(name?: string): string {
  const greeting = greetings[Math.floor(Math.random() * greetings.length)];
  return name ? `${getTimeGreeting()}, ${name}! ${greeting}` : `${getTimeGreeting()}! ${greeting}`;
}

export function getMotivation(): string {
  return motivations[Math.floor(Math.random() * motivations.length)];
}

export function getInsights(data: HabitData): { best: string; weak: string; tip: string } {
  const scores: Record<string, number> = {
    'Water': data.water / 8,
    'Exercise': Object.values(data.exercise.tasks).filter(Boolean).length / 5,
    'Diet': data.diet.meals.length > 0 ? 0.7 : 0,
    'Skincare': Object.values(data.skincare).filter(Boolean).length / 5,
    'Sleep': Math.min(data.sleep.hours / 8, 1),
    'Mental': data.mental.mood / 5,
  };

  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const best = sorted[0][0];
  const weak = sorted[sorted.length - 1][0];

  const tips: Record<string, string> = {
    Water: "Try keeping a water bottle at your desk! 💧",
    Exercise: "Start with just 5 minutes of stretching! 🧘",
    Diet: "Log at least one meal to start tracking! 🥗",
    Skincare: "Even just cleanser + moisturizer counts! ✨",
    Sleep: "Try going to bed 15 minutes earlier tonight! 🌙",
    Mental: "A 2-minute breathing exercise can shift everything! 🧘‍♀️",
  };

  return { best, weak, tip: tips[weak] || "Keep going, you're doing great! 💚" };
}

export function generateAIResponse(message: string, data: HabitData): string {
  const msg = message.toLowerCase();

  if (msg.includes('low') || msg.includes('sad') || msg.includes('bad') || msg.includes('depressed') || msg.includes('anxious') || msg.includes('stressed')) {
    return lowMoodResponses[Math.floor(Math.random() * lowMoodResponses.length)];
  }

  if (msg.includes('motivat') || msg.includes('inspire') || msg.includes('push')) {
    const score = Math.round(
      (data.water / 8 + Object.values(data.exercise.tasks).filter(Boolean).length / 5) / 2 * 100
    );
    return `${getMotivation()} You've already completed ${score}% of your daily habits today! That's seriously impressive! 🚀`;
  }

  if (msg.includes('water') || msg.includes('drink') || msg.includes('hydrat')) {
    return `${waterReminders[Math.floor(Math.random() * waterReminders.length)]} You've had ${data.water}/8 glasses today!`;
  }

  if (msg.includes('exercise') || msg.includes('workout') || msg.includes('move')) {
    const done = Object.values(data.exercise.tasks).filter(Boolean).length;
    return `${exerciseMotivation[Math.floor(Math.random() * exerciseMotivation.length)]} You've done ${done}/5 exercises today!`;
  }

  if (msg.includes('sleep') || msg.includes('tired') || msg.includes('rest')) {
    return `Getting good sleep is SO important! 🌙 Last night you logged ${data.sleep.hours} hours. ${data.sleep.hours < 7 ? "Try to get a bit more rest tonight — your body will love you for it! 💤" : "That's great! Keep up the healthy sleep schedule! 😴"}`;
  }

  if (msg.includes('eat') || msg.includes('food') || msg.includes('diet') || msg.includes('hungry')) {
    const totalCals = data.diet.meals.reduce((s, m) => s + m.calories, 0);
    return `Let's talk food! 🍎 You've logged ${data.diet.meals.length} meals today (${totalCals} cal). ${totalCals < 1500 ? "Make sure you're eating enough to fuel your amazing self!" : "You're doing great with tracking! Keep it up!"}`;
  }

  if (msg.includes('help') || msg.includes('what can')) {
    return "I'm here for you! 💚 You can:\n- Ask me to **motivate you** 💪\n- Tell me you're **feeling low** 💙\n- Ask about your **habits** progress 📊\n- Get **wellness tips** 🌿\n- Just **chat** — I'm always listening! 🤗";
  }

  if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
    return `Hey there! 👋 So happy you're here! How are you feeling today? I'm here to help with anything — habits, motivation, or just a friendly chat! 💚`;
  }

  if (msg.includes('thank')) {
    return "Aww, you're so welcome! 🥰 That's what I'm here for! Never hesitate to reach out, okay? 💚";
  }

  // Default contextual response
  const insights = getInsights(data);
  const responses = [
    `I noticed your ${insights.best} habit is going strong today! 🌟 Keep that momentum going! Meanwhile, ${insights.tip}`,
    `You're making progress! 💚 Your strongest area today is ${insights.best}. Want me to help you with ${insights.weak}?`,
    `Every conversation with you makes my day! 😊 Quick update: you're rocking ${insights.best} today. ${insights.tip}`,
  ];
  return responses[Math.floor(Math.random() * responses.length)];
}

export function getReflectiveQuestion(note: string): string {
  const questions = [
    "That's really insightful. What do you think triggered this feeling? 🤔",
    "I appreciate you sharing that. How does writing it out make you feel? 📝",
    "That's powerful. If your best friend told you this, what would you say to them? 💭",
    "Thank you for being so honest with yourself. What's one small thing that could make tomorrow better? 🌅",
    "I hear you. Is there a pattern you've noticed with these thoughts? 🧩",
    "That takes courage to write down. What would the most compassionate version of yourself say right now? 💚",
  ];
  return questions[Math.floor(Math.random() * questions.length)];
}
