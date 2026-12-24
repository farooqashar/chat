# Chat React/Socket.io Site

This is a simple chatting site built using Express, Node.js, React.js, and Socket.io in order to send messages between different people via the same chat room. Open up two windows and try it out!

# Running Locally 

Use Node.js 24 LTS and npm to run the frontend and backend locally.

## Cloning 

```
git clone https://github.com/farooqashar/chat.git
cd chat
```

## Installing requirements 

```
(cd client && npm install)
(cd server && npm install)
```

## Starting Frontend Server 

```
cd client
npm start
```

Open `http://localhost:3000/` in two windows to try the chat with the local backend running. The frontend is also hosted at https://chat-green-psi.vercel.app/.

## Starting Backend Server

```
cd server
node index.js
```
The backend server is located at `http://localhost:3002/`.

**Front Page of Site With A Chat Example Between Two Users**

![Front Page of Site With A Chat Example Between Two Users](https://raw.githubusercontent.com/farooqashar/chat/readme_images/images/frontend.png)


**Backend Server Running Status**

![Backend Server Running Status](https://raw.githubusercontent.com/farooqashar/chat/readme_images/images/backend.png)
