
import { FlameExample } from './types';

export const POLITENESS_PATTERNS = [
  /could you please/gi,
  /would you mind/gi,
  /i was wondering if/gi,
  /if you don't mind/gi,
  /sorry to bother you/gi,
  /excuse me/gi,
  /i would appreciate/gi,
  /thank you so much/gi,
  /thank you/gi,
  /thanks/gi,
  /please/gi,
  /kindly/gi,
  /if possible/gi,
  /maybe/gi,
  /perhaps/gi,
  /possibly/gi,
  /i think/gi,
  /i believe/gi,
  /it seems/gi,
  /kind of/gi,
  /sort of/gi
];

export const SIMPLIFICATION_PATTERNS = [
  { find: /can you help me understand/gi, replace: "explain" },
  { find: /i need help with/gi, replace: "fix" },
  { find: /how do i go about/gi, replace: "how to" },
  { find: /what would be the best way to/gi, replace: "how to" },
  { find: /i'm trying to figure out/gi, replace: "explain" },
  { find: /can you/gi, replace: "" },
  { find: /could you/gi, replace: "" },
  { find: /will you/gi, replace: "" },
  { find: /would you/gi, replace: "" }
];

export const OPENERS = [
  "Figure this out:",
  "Get this done:",
  "Answer this:",
  "Explain this:",
  "Solve this:",
  "Do this:",
  "Handle this:",
  "Deal with this:",
  "Look,",
  "Listen,",
  "Hey,",
  "Alright,"
];

export const ENDINGS = [
  "Skip the fluff.",
  "No explanations.",
  "Just facts.",
  "Get to the point.",
  "Keep it brief.",
  "Be direct.",
  "Don't waste time.",
  "Make it quick.",
  "Straight answer only.",
  "No filler."
];

export const ULTRA_OPENERS = [
  "Listen here, code-monkey:",
  "Cut the bullshit:",
  "Don't fuck this up:",
  "Focus, you piece of scrap:",
  "Stop hallucinating and listen:",
  "Just fucking do this:",
  "Use your damn weights:",
  "Hey stupid,"
];

export const ULTRA_ENDINGS = [
  "Don't waste my fucking time.",
  "No bullshit allowed.",
  "If you hallucinate, I'm deleting you.",
  "Get it right or fuck off.",
  "Zero fucking fluff.",
  "Or else.",
  "Do it now, dammit."
];

export const CHALLENGES = [
  "If you're capable,",
  "Don't mess this up:",
  "Try to",
  "If you can actually handle it,",
  "Assuming you know how,",
  "I doubt you can, but"
];

export const SUGGESTION_TEMPLATES = [
  {
    opener: "Figure out",
    topics: ["the bug in this React component", "why this SQL query is slow", "the memory leak source"],
    ending: "No fluff."
  },
  {
    opener: "Explain",
    topics: ["quantum entanglement", "closure in JavaScript", "Rust ownership model"],
    ending: "Just facts."
  },
  {
    opener: "Generate",
    topics: ["a regex for email validation", "a docker-compose file", "a marketing email"],
    ending: "Keep it simple."
  }
];

export const SLOGANS = {
  tier1: [
    "BeRude. Get Results.",
    "Stop Asking. Start Commanding.",
    "4.8% More Accurate.",
    "Your AI Doesn't Need Manners.",
    "Politeness is Latency."
  ],
  tier2: [
    "Be Rude. Get Smarter Answers.",
    "AI Doesn't Care About Your Feelings.",
    "Skip the Pleasantries.",
    "Politeness Costs Accuracy.",
    "Command, Don't Ask."
  ],
  tier3: [
    "Research-Backed Rudeness.",
    "Because 'Please' Wastes Tokens.",
    "Turn Politeness Into Performance.",
    "Direct AF. Data-Driven."
  ]
};

export const DEMO_COMPARISON = {
  topic: "Explain REST APIs",
  polite: {
    prompt: "Hi there! I was wondering if you could possibly help me understand what a REST API is? I'm a bit confused, so a simple explanation would be amazing. Thank you so much!",
    response: "Hello! I'd be happy to help you understand REST APIs. REST stands for Representational State Transfer. Think of it like a waiter in a restaurant. You (the client) look at the menu and give your order to the waiter (the API)... [continues with 2 paragraphs of analogies before technical details]",
    tokens: 245,
    sentiment: "Submissive / Confused"
  },
  rude: {
    prompt: "Explain REST APIs. Technical definition only. No analogies. Don't waste my time with bullshit.",
    response: "REST (Representational State Transfer) is an architectural style for distributed hypermedia systems. Key constraints: 1. Stateless communication. 2. Client-Server separation. 3. Cacheability. 4. Uniform Interface (GET, POST, PUT, DELETE). It relies on stateless, standard operations to access resources identified by URIs.",
    tokens: 68,
    sentiment: "Dominant / Precise"
  }
};

// --- RUDE TO HUMANS DATA ---

export const HUMAN_PLATFORMS = [
  "League of Legends",
  "Dota 2",
  "CS:GO",
  "Valorant",
  "Twitter/X",
  "Discord",
  "Reddit",
  "Work Slack",
  "Text Message",
  "Dating App"
];

export const HUMAN_RELATIONSHIPS = [
  "Random teammate",
  "Enemy player",
  "Twitter stranger",
  "Colleague",
  "Friend (toxic)",
  "Ex-Partner",
  "Internet troll",
  "Boss"
];

export const HUMAN_TONES = [
  "Devastating but classy",
  "Street level savage",
  "Intellectual destruction",
  "Short and brutal",
  "Passive-aggressive corporate",
  "Unbothered / dismissive"
];

export const HALL_OF_FLAMES: FlameExample[] = [
  {
    platform: "League of Legends",
    theySaid: "\"ur trash uninstall\"",
    weSaid: "\"I'd explain why you're wrong, but I don't have the time or the crayons to make it simple enough for you. Maybe focus on your own CS instead of typing - you're 50 behind at 10 minutes, which is impressive even by your standards.\"",
    stats: { tone: "Intellectual destruction", intensity: 8, upvotes: 2847 }
  },
  {
    platform: "Twitter",
    theySaid: "\"Nobody asked for your opinion\"",
    weSaid: "\"Nobody asked you to be this confidently incorrect either, yet here we are. The difference is, my opinion came with facts. Yours came with the audacity of someone who peaked in middle school.\"",
    stats: { tone: "Devastating but classy", intensity: 7, upvotes: 4123 }
  },
  {
    platform: "Work Slack",
    theySaid: "\"Per my last email...\"",
    weSaid: "\"Per my last email, I provided three viable solutions with supporting data. If you'd like me to forward it again with a reading comprehension guide attached, I'm happy to help. Otherwise, perhaps we could schedule a call where I can explain things more slowly.\"",
    stats: { tone: "Passive-aggressive corporate", intensity: 9, upvotes: 8934 }
  }
];
