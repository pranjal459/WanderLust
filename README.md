# WanderLust

An Airbnb-style property listing web app where users can browse stays, add their own listings and leave reviews.

**Live demo:** https://wanderlust-com4.onrender.com/listings

> Hosted on a free server, so the first visit after a break can take a little while to load.

## Features

- Sign up, log in and log out
- Create, view, edit and delete listings
- Only a listing's owner can edit or delete it
- Add reviews with ratings; only the author can delete a review
- Image uploads with Cloudinary
- Location geocoding with Mapbox
- Filter listings by category: Trending, Bed, Iconic Cities, Mountains, Castles, Amazing Pools, Camping, Farms, Arctic, Domes, Boats
- Input validation on the server with Joi
- Login sessions stored in MongoDB

## Tech Stack

| Layer | Tools |
|---|---|
| Backend | Node.js, Express |
| Database | MongoDB Atlas, Mongoose |
| Views | EJS, ejs-mate, Bootstrap |
| Authentication | Passport (local strategy), express-session, connect-mongo |
| Services | Cloudinary, Mapbox |
| Hosting | Render |

## Project Structure

```
controller/    request handling logic
models/        Mongoose schemas (listing, review, user)
routes/        Express routes
views/         EJS pages, layouts and partials
public/        static files (CSS, JavaScript)
utils/         helpers and the category list
middleware.js  login, ownership and validation checks
schema.js      Joi validation schemas
index.js       application entry point
```

## Run Locally

**Requirements:** Node.js 20.19 or newer, a MongoDB Atlas database (or your own MongoDB server), and Cloudinary and Mapbox accounts.

1. Clone the repository

   ```
   git clone https://github.com/pranjal459/WanderLust.git
   cd WanderLust
   ```

2. Install dependencies

   ```
   npm install
   ```

3. Create a `.env` file in the project root

   ```
   ATLAS_DB_URL=your_mongodb_connection_string
   SESSION_SECRET=a_long_random_string
   CLOUD_NAME=your_cloudinary_cloud_name
   CLOUD_API_KEY=your_cloudinary_api_key
   CLOUD_API_SECRET=your_cloudinary_api_secret
   MAP_API_TOKEN=your_mapbox_token
   ```

4. Start the app

   ```
   npm start
   ```

5. Open http://localhost:8080/listings

## Author

Pranjal Yadav ([@pranjal459](https://github.com/pranjal459))
