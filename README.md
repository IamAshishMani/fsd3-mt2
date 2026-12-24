# CampusHub

A campus event registration project built with React, Vite, Express, Mongoose and MongoDB.

The dashboard shows event and registration totals, upcoming events and open seats. You can add, search and delete events, register students, and filter the student list by event. MongoDB stores all records in `CampusEventDB`.
## Live Demo

Click this link: https://fsd3-mt2-3yol.onrender.com/

## Run locally

Use Node.js 22.12+ or 24 and start MongoDB locally. You can also use MongoDB Atlas.

1. Copy `backend/.env.example` to `backend/.env` and `frontend/.env.example` to `frontend/.env`. The defaults work with local MongoDB. For Atlas, set `MONGODB_URI` in the backend only.
2. From the project root, run these commands.

```sh
npm ci --prefix backend
npm ci --prefix frontend
npm run build --prefix frontend
npm start --prefix backend
```

Open [localhost:5000](http://localhost:5000). Express serves the built React app and the API. For live frontend changes, keep Express running and use `npm run dev --prefix frontend` in a second terminal. Open the Vite URL it prints.

## Quick check

Add an event with two seats. Register a student and reload the page. Try the same roll number or email again. The request should fail without using the second seat. Deleting an event also deletes its registrations.

## Deploy on Render

Push both folders and this README to one GitHub repository named `fsd3-mt2`. In Render, create a Blueprint from the repository using `render.yaml`. Set `MONGODB_URI` to the Atlas connection string and allow the service's outbound IP ranges in Atlas. Check the live site by saving a registration and refreshing the page.

Use test records only. Anyone with access can see student details and delete events. Keep `.env`, database credentials and `node_modules` out of Git.
