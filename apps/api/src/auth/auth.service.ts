import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma.js";
import { env } from "../lib/env.js";

export function signToken(user: { id: string; email: string; role: string }) {
  return jwt.sign(
    { sub: user.id, email: user.email, role: user.role },
    env.JWT_SECRET,
    { expiresIn: "2h" }
  );
}

export async function registerUser(input: {
  email: string;
  password: string;
  name?: string;
}) {
  const exists = await prisma.user.findUnique({ where: { email: input.email } });
  if (exists) {
    return { ok: false as const, message: "Email already in use" };
  }

  const hash = await bcrypt.hash(input.password, 10);
  const user = await prisma.user.create({
    data: { email: input.email, password: hash, name: input.name }
  });

  const token = signToken({ id: user.id, email: user.email, role: user.role });
  return { ok: true as const, token, user: { id: user.id, email: user.email, role: user.role, name: user.name } };
}

export async function loginUser(input: { email: string; password: string }) {
  const user = await prisma.user.findUnique({ where: { email: input.email } });
  if (!user) return { ok: false as const, message: "Invalid credentials" };

  const valid = await bcrypt.compare(input.password, user.password);
  if (!valid) return { ok: false as const, message: "Invalid credentials" };

  const token = signToken({ id: user.id, email: user.email, role: user.role });
  return { ok: true as const, token, user: { id: user.id, email: user.email, role: user.role, name: user.name } };
}