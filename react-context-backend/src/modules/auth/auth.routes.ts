import { Router } from "express";
import { randomUUID } from "node:crypto";

import { users } from "../../data/users.js";
import type { User } from "../../data/users.js";

export const authRouter = Router();

const SESSION_COOKIE = "session_id";

interface Session {
  user: User;
  expiresAt: number;
}

const sessions = new Map<string, Session>();

const SESSION_DURATION = 24 * 60 * 60 * 1000;

export function getSessionUser(
  sessionId: string | undefined
): User | null {
  if (!sessionId) {
    return null;
  }

  const session = sessions.get(sessionId);

  if (!session) {
    return null;
  }

  if (session.expiresAt <= Date.now()) {
    sessions.delete(sessionId);

    return null;
  }

  return session.user;
}

// Login API
authRouter.post("/login", async (req, res) => {
  await new Promise<void>((resolve) =>
    setTimeout(resolve, 1000)
  );

  const { email, password } = req.body ?? {};

  const foundUser = users.find(
    (user) =>
      user.email === email &&
      user.password === password
  );

  if (!foundUser) {
    res.status(401).json({
      success: false,
      message: "Invalid email or password",
    });

    return;
  }

  const user: User = {
    id: foundUser.id,
    name: foundUser.name,
    email: foundUser.email,
    role: foundUser.role,
  };

  // Remove the previous session, if any
  const oldSessionId = req.cookies[SESSION_COOKIE];

  if (oldSessionId) {
    sessions.delete(oldSessionId);
  }

  // Create a new session
  const sessionId = randomUUID();

  sessions.set(sessionId, {
    user,
    expiresAt: Date.now() + SESSION_DURATION,
  });

  // Set session cookie
  res.cookie(SESSION_COOKIE, sessionId, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    maxAge: SESSION_DURATION,
    path: "/",
  });

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: user,
  });
});

// Current user API
authRouter.get("/me", (req, res) => {
  const sessionId = req.cookies[SESSION_COOKIE];

  const session = sessions.get(sessionId);

  if (!session || session.expiresAt <= Date.now()) {
    if (sessionId) {
      sessions.delete(sessionId);
    }

    res.status(401).json({
      success: false,
      message: "Not authenticated",
    });

    return;
  }

  res.status(200).json({
    success: true,
    message: "User retrieved successfully",
    data: session.user,
  });
});

// Logout API
authRouter.post("/logout", (req, res) => {
  const sessionId = req.cookies[SESSION_COOKIE];

  if (sessionId) {
    sessions.delete(sessionId);
  }

  res.clearCookie(SESSION_COOKIE, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/",
  });

  res.status(200).json({
    success: true,
    message: "Logout successful",
    data: null,
  });
});