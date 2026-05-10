# Responsive News Website

## One-Line Summary
A responsive news website built using HTML, CSS, and JavaScript that fetches real-time news articles using NewsAPI.

---

# Project Overview
The Responsive News Website is a frontend web application that allows users to explore the latest news articles from different categories such as Technology, Sports, Business, and Entertainment. Users can also search for news by topic and switch between light and dark themes.

The project focuses on responsive UI design, API integration, dynamic DOM manipulation, and user-friendly interaction.

---

# Problem Statement
Many news websites are overloaded with ads, poor responsiveness, and complicated interfaces. This project aims to provide a clean, fast, and responsive news browsing experience where users can quickly search and explore current news topics.

---

# Dataset / API Used
This project uses real-time news data from:

- NewsAPI

Website:
https://newsapi.org/

Data fetched includes:
- News title
- Description/content
- Published date
- News image
- Article URL
- News category

---

# Tools and Technologies Used

## Frontend
- HTML5
- CSS3
- JavaScript (ES6)

## API
- NewsAPI

## Styling Features
- CSS Grid
- Flexbox
- Media Queries
- CSS Variables
- Dark Mode

## Version Control
- Git
- GitHub

---

# Features
- Responsive design for mobile, tablet, and desktop
- Search news by topic
- Category-based filtering
- Dark mode support
- Dynamic news rendering
- Loading spinner
- Real-time news fetching
- Fallback image support
- Time-ago news publishing display

---

# Methods and Functionality

## 1. API Integration
Used fetch() to retrieve real-time news data from NewsAPI.

## 2. Dynamic DOM Manipulation
News cards are dynamically generated using JavaScript.

## 3. Responsive Layout
Implemented CSS Grid and Media Queries for responsiveness.

## 4. Theme Switching
Dark mode functionality implemented using:
- CSS variables
- localStorage

## 5. Search Functionality
Users can search for specific topics using the search bar.

---

# Key Insights Learned
- Working with REST APIs
- Handling asynchronous JavaScript using async/await
- Responsive web design principles
- DOM manipulation techniques
- Managing loading states
- Using localStorage for theme persistence
- Error handling in API requests

---

# Modular Output Structure

## Files Structure

```bash
Responsive-News-Website/
│
├── index.html
├── style.css
├── app.js
├── config.js
├── images/
│   └── no-image.png
├── README.md
└── .gitignore
```

---

# How to Run This Project

## Step 1: Clone Repository

```bash
git clone https://github.com/your-username/responsive-news-website.git
```

## Step 2: Open Project Folder

```bash
cd responsive-news-website
```

## Step 3: Add Your API Key

Create a file named:

```bash
config.js
```

Add:

```js
const my_api_key = "YOUR_API_KEY";
```

Get your API key from:
https://newsapi.org/

---

## Step 4: Open index.html
Run the project using:
- VS Code Live Server
OR
- Open index.html directly in browser

---

# Results
The project successfully:
- Fetches and displays real-time news
- Supports responsive layouts
- Implements dark mode
- Handles missing images gracefully
- Allows category filtering and topic search

The application works smoothly across desktop, tablet, and mobile devices.

---

# Future Improvements
- Add pagination or infinite scrolling
- Add voice search
- Add bookmarking functionality
- Add multilingual support
- Improve search suggestions
- Add trending topics section
- Deploy using Netlify or Vercel
- Use backend to securely store API keys

---

# Challenges Faced
- API rate limit handling
- Managing responsive layouts
- Handling missing article images
- Correctly calculating relative publish time
- Dark mode persistence

---

# Author
Insha Fatima

---

# Contact
GitHub:
https://github.com
/inshafatima2


Email:
insha27fatima@gmail.com

Live Demo:
https://news-app-w001.netlify.app

---
