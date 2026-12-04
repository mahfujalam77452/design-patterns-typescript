export class DatabaseConnection {
    private static instance: DatabaseConnection | null = null;

    private constructor() {
        console.log("DatabaseConnection instance created");
    }

    public static getInstance(): DatabaseConnection {
        if (DatabaseConnection.instance === null) {
            DatabaseConnection.instance = new DatabaseConnection();
        }

        return DatabaseConnection.instance;
    }

    public connect(): void {
        console.log("Database connected successfully");
    }

    public disconnect(): void {
        console.log("Database disconnected");
    }
}