import express from 'express';
import bodyParser from 'body-parser';
const methodOverride = require('method-override');
import path from 'path';
import { TaskController } from './controllers/TaskController';
import { DatabaseConnection } from './database/connection';

class TodoListApp {
  private app: express.Application;
  private taskController: TaskController;
  private port: number;

  constructor(port: number = 3000) {
    this.app = express();
    this.port = port;
    this.taskController = new TaskController();
    
    this.configureMiddleware();
    this.configureRoutes();  
    this.configureViewEngine();
  }

  private configureMiddleware(): void {
    this.app.use(bodyParser.urlencoded({ extended: true }));
    this.app.use(bodyParser.json());
    this.app.use(methodOverride('_method'));
    this.app.use(express.static(path.join(__dirname, '../public')));
  }

  private configureViewEngine(): void {
    this.app.set('view engine', 'ejs');
    this.app.set('views', path.join(__dirname, '../views'));
  }

  private configureRoutes(): void {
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

  async start(): Promise<void> {
    try {
      // Connect to database
      const db = DatabaseConnection.getInstance();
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
    } catch (error) {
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