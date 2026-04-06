import { User } from "../types/User";

export class UserService {

    private users: User[] = [];
    private currentId: number = 1;

    createUser(name: string, email: string): User {

        const user: User = {
            id: this.currentId++,
            name,
            email,
            role: "USER"
        };

        this.users.push(user);
        return user;
    }

    getAllUsers(): User[] {
        return this.users;
    }

    findUserById(id: number): User | undefined {
        return this.users.find(u => u.id === id);
    }
}
