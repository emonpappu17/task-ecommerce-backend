import app from './app';
import { config } from './app/config/config';
import { connectDB } from './app/config/db';
import { seedAdmin } from './app/utils/seedAdmin';

const PORT = config.port;

const startServer = async (): Promise<void> => {
    try {
        // Connect to MongoDB
        await connectDB();

        await seedAdmin();

        // Start Express Server
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            console.log(`Environment: ${config.nodeEnv}`);
            console.log(`API Health: http://localhost:${PORT}/api/health`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();

// Graceful Shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM signal received: closing HTTP server');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('SIGINT signal received: closing HTTP server');
    process.exit(0);
});
