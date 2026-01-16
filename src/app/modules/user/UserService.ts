import { IUser } from "../../interfaces";

export class UserService {
    async register(userData: Partial<IUser>): Promise<IUser> {
        const { email, password, name } = userData;

        if (!email, !password, !name) {
            throw new Error
        }
    }
}

export const userService = new UserService();