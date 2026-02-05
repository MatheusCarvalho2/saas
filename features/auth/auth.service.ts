import bcrypt from "bcryptjs";
import { UserRepository } from "../users/user.repository";
import { AppError } from "../shared/errors/app-error";

export class AuthService {
  private users = new UserRepository()

  async register(data: {
    name: string
    email: string
    password: string
  }) {
    const exists = await this.users.findByEmail(data.email)
    if(exists) {
      throw new AppError("User already exists", 409);
    }

    const hashedPassword = await bcrypt.hash(data.password, 10)

    return this.users.create({
      ...data,
      password: hashedPassword,
    });
  }

  async login(email: string, password: string) {
    const user = await this.users.findByEmail(email)
    if(!user) {
      throw new AppError("Invalid credentials", 403);
    }

    const match = await bcrypt.compare(password, user.password)
    if(!match) {
      throw new AppError("Invalid credentials", 403);
    }

    return user
  }
}
