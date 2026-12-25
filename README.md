<a href="https://muhammad-tayyab-portfolio-omega.vercel.app/projects/fast-ragger/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/cover-dark.svg">
    <img width="100%" src="./docs/cover-light.svg" alt="FAST_RAGger Web — Chat interface">
  </picture>
</a>

[Project overview](https://muhammad-tayyab-portfolio-omega.vercel.app/projects/fast-ragger/) · [Engineering article](https://muhammad-tayyab-portfolio-omega.vercel.app/notes/testing-campus-rag/) · [Portfolio](https://muhammad-tayyab-portfolio-omega.vercel.app/) · [GitHub profile](https://github.com/tyab07)

# FAST_RAGger · Student chat interface

A React client for students exploring FAST-NUCES admissions, courses and campus life. A student can ask a question in everyday language, return to a saved conversation or start a separate thread for another program.

[Companion FastAPI service →](https://github.com/tyab07/Fast_RAGger_Backened)

## Run locally

Use Node.js 22.12 or newer and npm. Start the companion API first for saved chats and generated answers.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. The [client configuration](src/config.js) defaults to `http://localhost:8000`. To use a different backend, put its origin in `.env.local` and restart Vite.

```dotenv
VITE_API_URL=http://localhost:8000
```

## Try a student conversation

1. Sign up with a full name, email and password, then sign in with that account.
2. Create a chat and ask “Which entry tests can I use to apply to FAST?”
3. Start a second conversation. Reopen the first from the sidebar and check that the original exchange is still there after a reload.

If the sign-in screen displays **Demo Mode**, the API could not be reached. The simulated login lets you preview the interface. Check the backend before testing saved conversations.

## Inside the client

| Component | Responsibility |
| --- | --- |
| [LoginPage](src/LoginPage.jsx) | Email registration, sign-in and the optional Google popup |
| [useAuth](src/hooks/useAuth.js) | Save and clear the client session |
| [App](src/App.jsx) | Fetch chats, send messages and manage the active conversation |
| [SideBar](src/SideBar.jsx) | Switch conversations and manage chat history |
| [ChatMessage](src/ChatMessage.jsx) | Render individual messages |

### Google sign-in

[Firebase configuration](src/firebase.js) accepts a JSON web app configuration through `VITE_FIREBASE_CONFIG`. The popup returns a Firebase ID token. The companion API currently checks its own JWTs, so use email sign-in for the complete local flow. Keep model keys and server secrets out of client variables.

## Development commands

| Command | Purpose |
| --- | --- |
| `npm run lint` | Run ESLint |
| `npm run build` | Build production assets in `dist/` |
| `npm run preview` | Serve the production build locally |
