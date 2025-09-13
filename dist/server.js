"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const body_parser_1 = __importDefault(require("body-parser"));
const methodOverride = require('method-override');
const path_1 = __importDefault(require("path"));
const TaskController_js_1 = require("./controllers/TaskController.js");
const connection_js_1 = require("./database/connection.js");
class TodoListApp {
    constructor(port = 3000) {
        this.app = (0, express_1.default)();
        this.port = port;
        this.taskController = new TaskController_js_1.TaskController();
        this.configureMiddleware();
        this.configureRoutes();
        this.configureViewEngine();
    }
    configureMiddleware() {
        this.app.use(body_parser_1.default.urlencoded({ extended: true }));
        this.app.use(body_parser_1.default.json());
        this.app.use(methodOverride('_method'));
        this.app.use(express_1.default.static(path_1.default.join(__dirname, '../public')));
    }
    configureViewEngine() {
        this.app.set('view engine', 'ejs');
        this.app.set('views', path_1.default.join(__dirname, '../views'));
    }
    configureRoutes() {
        // Home route
        this.app.get('/', this.taskController.renderHome.bind(this.taskController));
        // Task CRUD routes
        this.app.post('/tasks', this.taskController.createTask.bind(this.taskController));
        this.app.put('/tasks/:id/complete', this.taskController.completeTask.bind(this.taskController));
        this.app.delete('/tasks/:id', this.taskController.deleteTask.bind(this.taskController));
        this.app.put('/tasks/:id', this.taskController.updateTask.bind(this.taskController));
        // Filter route
        this.app.get('/filter', this.taskController.filterTasks.bind(this.taskController));
        // Error handling      
        this.app.use((req, res) => {
            res.status(404).render('error', { error: 'Page not found' });
        });
    }
    async start() {
        try {
            // Connect to database
            const db = connection_js_1.DatabaseConnection.getInstance();
            await db.connect();
            // Start server
            this.app.listen(this.port, () => {
                console.log(`TodoList app running on http://localhost:${this.port}`);
                console.log('OOP Principles demonstrated:');
                console.log('- Inheritance: PersonalTask and WorkTask extend Task');
                console.log('- Polymorphism: complete() and calculateUrgency() methods');
                console.log('- Encapsulation: Private/protected members in classes');
                console.log('- Abstraction: Abstract Task class and BaseModel');
            });
        }
        catch (error) {
            console.error('Failed to start application:', error);
            process.exit(1);
        }
    }
}
// Start the application
if (require.main === module) {
    const app = new TodoListApp();
    app.start();
}
