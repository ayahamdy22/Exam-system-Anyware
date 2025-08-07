#  Fullstack Quiz & Announcement API
This folder contains the backend logic built with Node.js, Express, and MongoDB.

## to Run
npm install
npm start 

## to test
npm test

## API Endpoints
-- Base Url 
 http://localhost:3000

  ## -- Announcement routes
1- Create announcement   -> method (post)
 /api/announcement

-- example
  Body (form-data):
title   -> Text -> Exam Week Notice     
content -> Text -> The exam starts...   
author  -> Text -> Dr. Ahmed            
 photo  -> File ->  exam.jpg (optional)

2- Get all announcement   -> method (get)
/api/announcement

3-Get announcement by id  -> method (get)
/api/announcement/:id

4 Update announcement   -> method (patch)
/api/announcement/:id

5- Delete announcement  ->  method (delete)
/api/announcement/:id

## Quiz routes
1- Create quiz   -> method (post)
/api/quiz

-- example
 Body (JSON):
   {
     "title": "JS Basics",
     "questions": [
       {
         "question": "What is closure in JS?",
         "options": ["Function inside function", "Block", "Object", "Array"],
         "answer": "Function inside function"
       },
       ...
     ]
    "totalMarks": 10
   }


2- Get all quiz  -> method (get)
/api/quiz

3-Get quiz by id   -> method (get)
/api/quiz/:id

4 Update quiz   -> method (patch)  
/api/quiz/:id

5- Delete quiz  -> method (delete)
/api/quiz/:id
