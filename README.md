This is a README file for a Shoe Store Chatbot project. It contains instructions and information about the chatbot's functionality and setup.

To run in local system or server, follow these steps:
1. Clone the repository to your local machine.
2. Navigate to the backend directory and install dependencies:
   ```
   cd backend
   npm install
   ```  
3. Start the backend server:
   ```
    npm start
    ```
4. The server will run on http://localhost:3000 by default. You can test the API endpoint using tools like Postman or curl.
5. To test the chatbot, send a POST request to http://localhost:3000/api/chat with a JSON body containing the user message, for example:
   ```
   {
     "message": "What shoes do you have?"
   }
   ```
6. The chatbot will respond with a relevant message based on the user's input.
The chatbot is designed to handle various user queries related to shoe products, such as asking about available shoes, sizes, colors, and more. It uses a simple matching algorithm to find the best response based on the user's message. The backend is built using Node.js and Express, and it can be easily extended with additional routes and functionality as needed.
7. If you want to add more bot messages or modify existing ones, you can edit the `botData` array in the `bot.json` file located in the `src/data` directory.
8. To run the chatbot page directly run the index.html file in frontend directory. You can also serve it using a simple HTTP server if needed.
9. The chatbot will save conversation history in the `userdata` directory, creating JSON files for each conversation session.You can view the saved conversations by accessing the `GET /api/conversation` endpoint, which will return a list of all conversation files and their contents.
10. If you want to clear all conversation history, you can delete the file in the `userdata` directory.