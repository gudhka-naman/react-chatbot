# React Chatbot

## Description
A simple chat app built with React. You send a message and the chatbot replies, including answers to some basic React questions.

## Live Demo
[View the live demo](https://gudhka-naman.github.io/react-chatbot/)

## Screenshots
### Home
![Home screen](docs/chatbot-home.png)

### Chat
![Chat conversation](docs/chatbot-chats.png)

## Features
- Send messages with the Send button or the Enter key
- Clear the text box with the Escape key
- Loading spinner while the chatbot is replying
- Profile pictures and a time on each message
- Automatic scrolling to the latest message
- Chat history saved in the browser with `localStorage`
- Clear button to delete the chat
- Responsive layout

## Tech Stack
- React 19
- JavaScript (JSX)
- CSS3
- Vite
- [supersimpledev](https://www.npmjs.com/package/supersimpledev) for chatbot replies
- [Day.js](https://day.js.org/) for message times

## Folder Structure
```
react-chatbot/
├── docs/               # screenshots
├── src/
│   ├── assets/         # avatars and loading spinner
│   ├── components/     # ChatInput, ChatMessage, ChatMessages
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Installation
### Prerequisites
- Node.js 20 or newer (includes npm)
- Git (optional, for cloning)

### Steps
1. Clone the repository:
   ```bash
   git clone https://github.com/gudhka-naman/react-chatbot.git
   cd react-chatbot
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the address shown in the terminal.

## Learning Outcomes
- Breaking a UI into React components and passing data with props
- Managing data with `useState`
- Using `useEffect` and `useRef`, including a custom auto-scroll hook
- Handling asynchronous replies and errors
- Saving only plain data to `localStorage`, after a saved JSX element crashed the app on reload

## Credits and Acknowledgements
- Chatbot replies powered by the `supersimpledev` package