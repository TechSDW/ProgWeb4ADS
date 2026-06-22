import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { config } from "./config";

const BCRYPT_ROUNDS = 12;

function passwordToBytes(password: string): Buffer {
  const buffer = Buffer.from(password, "utf-8");
  if (buffer.length > 72) {
    throw new Error("Password cannot be longer than 72 bytes");
  }
  return buffer;
}

export function hashPassword(password: string): string {
  const hashed = bcrypt.hashSync(passwordToBytes(password), BCRYPT_ROUNDS);
  return hashed;
}

export function verifyPassword(password: string, hashedPassword: string): boolean {
  return bcrypt.compareSync(passwordToBytes(password), hashedPassword);
}

export function createAccessToken(userId: string, email: string): string {
  return jwt.sign({ sub: userId, email }, config.jwtSecret, {
    expiresIn: `${config.jwtExpireMinutes}m`,
  });
}
