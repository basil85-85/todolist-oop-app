"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseConnection = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
class DatabaseConnection {
    constructor() {
        this.isConnected = false;
    }
    static getInstance() {
        if (!DatabaseConnection.instance) {
            DatabaseConnection.instance = new DatabaseConnection();
        }
        return DatabaseConnection.instance;
    }
    async connect(uri = 'mongodb://localhost:27017/todolist') {
        if (this.isConnected) {
            console.log('Already connected to MongoDB');
            return;
        }
        try {
            await mongoose_1.default.connect(uri);
            this.isConnected = true;
            console.log('Connected to MongoDB');
        }
        catch (error) {
            console.error('MongoDB connection error:', error);
            process.exit(1);
        }
    }
    async disconnect() {
        if (!this.isConnected)
            return;
        await mongoose_1.default.disconnect();
        this.isConnected = false;
        console.log('Disconnected from MongoDB');
    }
}
exports.DatabaseConnection = DatabaseConnection;
