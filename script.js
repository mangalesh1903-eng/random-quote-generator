const QUOTES = [
  {
    text: "The unexamined life is not worth living.",
    author: "Socrates",
    category: "Wisdom",
  },
  {
    text: "Waste no more time arguing about what a good man should be. Be one.",
    author: "Marcus Aurelius",
    category: "Wisdom",
  },
  {
    text: "A journey of a thousand miles begins with a single step.",
    author: "Lao Tzu",
    category: "Wisdom",
  },
  {
    text: "If you tell the truth, you don't have to remember anything.",
    author: "Mark Twain",
    category: "Wisdom",
  },
  {
    text: "The only thing we have to fear is fear itself.",
    author: "Franklin D. Roosevelt",
    category: "Courage",
  },
  {
    text: "The best way out is always through.",
    author: "Robert Frost",
    category: "Courage",
  },
  {
    text: "No one can make you feel inferior without your consent.",
    author: "Eleanor Roosevelt",
    category: "Courage",
  },
  {
    text: "Courage is grace under pressure.",
    author: "Ernest Hemingway",
    category: "Courage",
  },
  {
    text: "You can't use up creativity. The more you use, the more you have.",
    author: "Maya Angelou",
    category: "Creativity",
  },
  {
    text: "Simplicity is about subtracting the obvious and adding the meaningful.",
    author: "John Maeda",
    category: "Creativity",
  },
  {
    text: "Imagination is more important than knowledge.",
    author: "Albert Einstein",
    category: "Creativity",
  },
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    category: "Creativity",
  },
  {
    text: "Begin at once to live, and count each separate day as a separate life.",
    author: "Seneca",
    category: "Life",
  },
  {
    text: "Not all those who wander are lost.",
    author: "J. R. R. Tolkien",
    category: "Life",
  },
  {
    text: "Life is what happens when you're busy making other plans.",
    author: "John Lennon",
    category: "Life",
  },
  {
    text: "To live is the rarest thing in the world. Most people exist, that is all.",
    author: "Oscar Wilde",
    category: "Life",
  },
];

const quoteDisplay = document.getElementById("quote-display");
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const quoteCategory = document.getElementById("quote-category");
const newQuoteBtn = document.getElementById("new-quote-btn");
const copyBtn = document.getElementById("copy-btn");
const copyLabel = document.getElementById("copy-label");
const filterButtons = document.querySelectorAll(".filter-btn");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let activeCategory = "All";
let currentQuote = QUOTES[0];
let transitionTimer = null;
let copyResetTimer = null;

function getFilteredQuotes() {
  if (activeCategory === "All") {
    return QUOTES;
  }
  return QUOTES.filter((quote) => quote.category === activeCategory);
}

function pickRandomQuote() {
  const pool = getFilteredQuotes();
  if (pool.length === 1) {
    return pool[0];
  }

  const candidates = pool.filter((quote) => quote.text !== currentQuote.text);
  const randomIndex = Math.floor(Math.random() * candidates.length);
  return candidates[randomIndex];
}

function applyQuote(quote) {
  currentQuote = quote;
  quoteText.textContent = quote.text;
  quoteAuthor.textContent = quote.author;
  quoteCategory.textContent = quote.category;
}

function showRandomQuote() {
  const nextQuote = pickRandomQuote();

  if (prefersReducedMotion.matches) {
    applyQuote(nextQuote);
    return;
  }

  clearTimeout(transitionTimer);
  quoteDisplay.classList.add("is-transitioning");

  transitionTimer = setTimeout(() => {
    applyQuote(nextQuote);
    quoteDisplay.classList.remove("is-transitioning");
  }, 190);
}

async function copyCurrentQuote() {
  const formatted = `"${currentQuote.text}" — ${currentQuote.author}`;

  try {
    await navigator.clipboard.writeText(formatted);
  } catch {
    // Fallback for restricted contexts such as local file:// pages
    const tempInput = document.createElement("textarea");
    tempInput.value = formatted;
    tempInput.setAttribute("readonly", "");
    tempInput.style.position = "absolute";
    tempInput.style.left = "-9999px";
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand("copy");
    document.body.removeChild(tempInput);
  }

  clearTimeout(copyResetTimer);
  copyBtn.classList.add("is-copied");
  copyLabel.textContent = "Copied!";

  copyResetTimer = setTimeout(() => {
    copyBtn.classList.remove("is-copied");
    copyLabel.textContent = "Copy quote";
  }, 1800);
}

function handleCategoryClick(event) {
  const selectedButton = event.currentTarget;
  const selectedCategory = selectedButton.dataset.category;

  if (selectedCategory === activeCategory) {
    return;
  }

  activeCategory = selectedCategory;

  filterButtons.forEach((button) => {
    const isActive = button === selectedButton;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  showRandomQuote();
}

function handleKeydown(event) {
  const interactiveTags = ["BUTTON", "INPUT", "TEXTAREA", "SELECT", "A"];
  const focusedTag = document.activeElement?.tagName;

  if (event.code === "Space" && !event.repeat && !interactiveTags.includes(focusedTag)) {
    event.preventDefault();
    showRandomQuote();
  }
}

newQuoteBtn.addEventListener("click", showRandomQuote);
copyBtn.addEventListener("click", copyCurrentQuote);
filterButtons.forEach((button) => button.addEventListener("click", handleCategoryClick));
document.addEventListener("keydown", handleKeydown);
