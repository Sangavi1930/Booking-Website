Setup Instructions

1️ .Clone the Repository
git clone <your-repo-link>
cd project-root

2️. Setup Backend

Navigate to backend folder:

cd backend

Install dependencies:

npm install

3️ .Configure Environment Variables

Create a .env file inside backend folder and add:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

Example:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ticketdb
JWT_SECRET=mysecret123

4️. Start Backend Server
npm run dev

or

node server.js

You should see:

MongoDB connected
Server running on http://localhost:5000

5️. Setup Frontend

Go to frontend folder:

cd ../frontend

Open the application:

Open login.html in your browser
Application Flow
Register a new user
Login with credentials
Access Dashboard
Choose booking type (Movie / Bus / Concert)
Fill booking details
Confirm booking
Download PDF ticket