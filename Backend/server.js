
require('dotenv').config();

const http = require('http');
const app = require('./app');
const { initializeSocket } = require('./socket');
const connectToDb = require('./db/db');

const port = process.env.PORT || 3000;

const server = http.createServer(app);

initializeSocket(server);

async function startServer() {
    try {
        await connectToDb();

        server.listen(port, '0.0.0.0', () => {
            console.log(`Server is running on port ${port}`);
        });

    } catch (error) {
        console.error('Server startup failed:', error);
        process.exit(1);
    }
}

startServer();
