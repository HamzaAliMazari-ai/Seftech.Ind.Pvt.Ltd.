const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { z } = require('zod');
const prisma = require('../config/prisma');
const env = require('../config/env');
const asyncHandler = require('../utils/asyncHandler');

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(6),
  newPassword: z.string().min(8),
});

function signToken(admin) {
  return jwt.sign(
    { id: admin.id, email: admin.email, name: admin.name, role: admin.role },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );
}

const login = asyncHandler(async (req, res) => {
  const { email, password } = loginSchema.parse(req.body);
  const admin = await prisma.adminUser.findUnique({ where: { email: email.toLowerCase().trim() } });
  if (!admin) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  const valid = await bcrypt.compare(password, admin.passwordHash);
  if (!valid) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  const token = signToken(admin);
  res.cookie('seftech_token', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.nodeEnv === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return res.json({
    token,
    user: { id: admin.id, email: admin.email, name: admin.name, role: admin.role },
  });
});

const logout = asyncHandler(async (_req, res) => {
  res.clearCookie('seftech_token');
  return res.json({ message: 'Signed out successfully.' });
});

const me = asyncHandler(async (req, res) => {
  const admin = await prisma.adminUser.findUnique({
    where: { id: req.admin.id },
    select: { id: true, email: true, name: true, role: true, createdAt: true },
  });
  if (!admin) {
    return res.status(404).json({ error: 'Admin user not found.' });
  }
  return res.json({ user: admin });
});

const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = changePasswordSchema.parse(req.body);
  const admin = await prisma.adminUser.findUnique({ where: { id: req.admin.id } });
  if (!admin) {
    return res.status(404).json({ error: 'Admin user not found.' });
  }

  const valid = await bcrypt.compare(currentPassword, admin.passwordHash);
  if (!valid) {
    return res.status(400).json({ error: 'Current password is incorrect.' });
  }

  const passwordHash = await bcrypt.hash(newPassword, 12);
  await prisma.adminUser.update({
    where: { id: admin.id },
    data: { passwordHash },
  });

  return res.json({ message: 'Password updated successfully.' });
});

module.exports = { login, logout, me, changePassword };
