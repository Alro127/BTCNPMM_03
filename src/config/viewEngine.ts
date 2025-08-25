import express, { Application } from 'express';

const configViewEngine = (app: Application): void => {
    // Set the view engine to EJS
    app.set('view engine', 'ejs');

    // Set the views directory
    app.set('views', './src/views');

    // Middleware to serve static files
    app.use(express.static('./src/public'));
}

export default configViewEngine;