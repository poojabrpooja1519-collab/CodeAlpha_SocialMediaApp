# CodeAlpha_SocialMediaApp
A mini social media web application built as part of the CodeAlpha Full Stack Development Internship (Task 2).

## Features
- User registration and login (JWT authentication)
- User profiles with bio, followers, and following count
- Create posts (text and image URL)
- Like and unlike posts
- Comment on posts
- Follow and unfollow other users

## Tech Stack
- **Frontend:** React, React Router, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** JWT, bcrypt

## How to Run
1. Clone the repository
2. In the `backend` folder: run `npm install`, add your own `.env` file with `MONGO_URI`, `PORT`, and `JWT_SECRET`, then run `node server.js`
3. In the `frontend` folder: run `npm install`, then `npm start`
  
