const fs = require('fs');
const path = require('path');
const { z } = require('zod');
const prisma = require('../config/prisma');
const { uploadDir } = require('../config/upload');
const asyncHandler = require('../utils/asyncHandler');
const slugify = require('../utils/slugify');

const pageSchema = z.object({
  title: z.string().trim().min(1),
  subtitle: z.string().nullable().optional(),
  heroTitle: z.string().nullable().optional(),
  heroSubtitle: z.string().nullable().optional(),
  heroImage: z.string().nullable().optional(),
  metaTitle: z.string().nullable().optional(),
  metaDescription: z.string().nullable().optional(),
  sections: z.record(z.any()).optional(),
});

const serviceSchema = z.object({
  slug: z.string().trim().optional(),
  title: z.string().trim().min(2),
  shortTitle: z.string().trim().nullable().optional(),
  category: z.string().trim().min(2),
  summary: z.string().trim().min(5),
  description: z.string().trim().min(10),
  highlights: z.array(z.string()).optional(),
  iconName: z.string().trim().optional(),
  imageUrl: z.string().trim().nullable().optional(),
  displayOrder: z.coerce.number().int().optional(),
  isPublished: z.boolean().optional(),
});

const projectSchema = z.object({
  slug: z.string().trim().optional(),
  title: z.string().trim().min(2),
  category: z.string().trim().min(2),
  status: z.enum(['COMPLETED', 'ONGOING', 'INVESTMENT']).default('COMPLETED'),
  client: z.string().trim().min(2),
  location: z.string().trim().min(2),
  country: z.string().trim().min(2),
  capacity: z.string().trim().nullable().optional(),
  financing: z.string().trim().nullable().optional(),
  summary: z.string().trim().min(5),
  scope: z.array(z.string()).optional(),
  featured: z.boolean().optional(),
  coverImage: z.string().trim().nullable().optional(),
  displayOrder: z.coerce.number().int().optional(),
  isPublished: z.boolean().optional(),
});

const enquiryUpdateSchema = z.object({
  status: z.enum(['NEW', 'IN_REVIEW', 'RESPONDED', 'ARCHIVED']).optional(),
  adminNotes: z.string().max(2000).nullable().optional(),
});

const settingsSchema = z.object({
  companyName: z.string().trim().min(2),
  tagline: z.string().trim().min(2),
  incorporatedYear: z.coerce.number().int().min(1900).max(2100),
  address: z.string().trim().min(5),
  corporateAddress: z.string().trim().nullable().optional(),
  phonePrimary: z.string().trim().min(5),
  phoneSecondary: z.string().trim().nullable().optional(),
  landline: z.string().trim().nullable().optional(),
  fax: z.string().trim().nullable().optional(),
  email: z.string().trim().email(),
  linkedinUrl: z.string().trim().nullable().optional(),
  mapsUrl: z.string().trim().nullable().optional(),
  presentationUrl: z.string().trim().nullable().optional(),
  footerAbout: z.string().trim().nullable().optional(),
});

const getDashboardStats = asyncHandler(async (_req, res) => {
  const [servicesCount, projectsCount, enquiriesCount, newEnquiriesCount, recentEnquiries] =
    await Promise.all([
      prisma.service.count(),
      prisma.project.count(),
      prisma.contactEnquiry.count(),
      prisma.contactEnquiry.count({ where: { status: 'NEW' } }),
      prisma.contactEnquiry.findMany({
        orderBy: { createdAt: 'desc' },
        take: 5,
      }),
    ]);

  return res.json({
    stats: {
      servicesCount,
      projectsCount,
      enquiriesCount,
      newEnquiriesCount,
    },
    recentEnquiries,
  });
});

// Pages CMS
const listPages = asyncHandler(async (_req, res) => {
  const pages = await prisma.pageContent.findMany({ orderBy: { id: 'asc' } });
  return res.json({ pages });
});

const updatePage = asyncHandler(async (req, res) => {
  const data = pageSchema.parse(req.body);
  const page = await prisma.pageContent.update({
    where: { slug: req.params.slug },
    data,
  });
  return res.json({ page });
});

// Services CRUD
const listServices = asyncHandler(async (_req, res) => {
  const services = await prisma.service.findMany({
    orderBy: [{ displayOrder: 'asc' }, { id: 'asc' }],
  });
  return res.json({ services });
});

const createService = asyncHandler(async (req, res) => {
  const data = serviceSchema.parse(req.body);
  const slug = data.slug ? slugify(data.slug) : slugify(data.title);
  const service = await prisma.service.create({
    data: {
      ...data,
      slug,
      highlights: data.highlights || [],
    },
  });
  return res.status(201).json({ service });
});

const updateService = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
  const data = serviceSchema.parse(req.body);
  const service = await prisma.service.update({
    where: { id },
    data: {
      ...data,
      slug: data.slug ? slugify(data.slug) : undefined,
      highlights: data.highlights ?? undefined,
    },
  });
  return res.json({ service });
});

const deleteService = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
  await prisma.service.delete({ where: { id } });
  return res.json({ message: 'Service deleted.' });
});

// Projects CRUD
const listProjects = asyncHandler(async (_req, res) => {
  const projects = await prisma.project.findMany({
    orderBy: [{ displayOrder: 'asc' }, { id: 'asc' }],
    include: { images: { orderBy: { displayOrder: 'asc' } } },
  });
  return res.json({ projects });
});

const createProject = asyncHandler(async (req, res) => {
  const data = projectSchema.parse(req.body);
  const slug = data.slug ? slugify(data.slug) : slugify(data.title);
  const project = await prisma.project.create({
    data: {
      ...data,
      slug,
      scope: data.scope || [],
    },
    include: { images: true },
  });
  return res.status(201).json({ project });
});

const updateProject = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
  const data = projectSchema.parse(req.body);
  const project = await prisma.project.update({
    where: { id },
    data: {
      ...data,
      slug: data.slug ? slugify(data.slug) : undefined,
      scope: data.scope ?? undefined,
    },
    include: { images: { orderBy: { displayOrder: 'asc' } } },
  });
  return res.json({ project });
});

const deleteProject = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
  await prisma.project.delete({ where: { id } });
  return res.json({ message: 'Project deleted.' });
});

// Project Image Upload & Management
const uploadProjectImage = asyncHandler(async (req, res) => {
  const projectId = Number(req.params.id);
  const project = await prisma.project.findUnique({ where: { id: projectId } });
  if (!project) {
    return res.status(404).json({ error: 'Project not found.' });
  }

  let imageUrl = req.body.imageUrl ? String(req.body.imageUrl).trim() : '';
  if (req.file) {
    imageUrl = `/uploads/${req.file.filename}`;
  }
  if (!imageUrl) {
    return res.status(400).json({ error: 'Provide an image file or imageUrl.' });
  }

  const count = await prisma.projectImage.count({ where: { projectId } });
  const image = await prisma.projectImage.create({
    data: {
      projectId,
      imageUrl,
      caption: req.body.caption ? String(req.body.caption).trim() : null,
      displayOrder: count + 1,
    },
  });

  if (!project.coverImage) {
    await prisma.project.update({
      where: { id: projectId },
      data: { coverImage: imageUrl },
    });
  }

  return res.status(201).json({ image });
});

const deleteProjectImage = asyncHandler(async (req, res) => {
  const imageId = Number(req.params.imageId);
  const img = await prisma.projectImage.findUnique({ where: { id: imageId } });
  if (!img) {
    return res.status(404).json({ error: 'Image not found.' });
  }

  await prisma.projectImage.delete({ where: { id: imageId } });

  if (img.imageUrl.startsWith('/uploads/')) {
    const filename = path.basename(img.imageUrl);
    const fullPath = path.join(uploadDir, filename);
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }
  }

  return res.json({ message: 'Project image removed.' });
});

// Enquiries
const listEnquiries = asyncHandler(async (req, res) => {
  const { status } = req.query;
  const where = status && status !== 'ALL' ? { status: String(status).toUpperCase() } : {};
  const enquiries = await prisma.contactEnquiry.findMany({
    where,
    orderBy: { createdAt: 'desc' },
  });
  return res.json({ enquiries });
});

const updateEnquiry = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
  const data = enquiryUpdateSchema.parse(req.body);
  const enquiry = await prisma.contactEnquiry.update({
    where: { id },
    data,
  });
  return res.json({ enquiry });
});

const deleteEnquiry = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
  await prisma.contactEnquiry.delete({ where: { id } });
  return res.json({ message: 'Enquiry deleted.' });
});

// Site Settings
const getSettings = asyncHandler(async (_req, res) => {
  const settings = await prisma.siteSetting.findFirst();
  return res.json({ settings });
});

const updateSettings = asyncHandler(async (req, res) => {
  const data = settingsSchema.parse(req.body);
  const existing = await prisma.siteSetting.findFirst();
  const settings = existing
    ? await prisma.siteSetting.update({ where: { id: existing.id }, data })
    : await prisma.siteSetting.create({ data });
  return res.json({ settings });
});

module.exports = {
  getDashboardStats,
  listPages,
  updatePage,
  listServices,
  createService,
  updateService,
  deleteService,
  listProjects,
  createProject,
  updateProject,
  deleteProject,
  uploadProjectImage,
  deleteProjectImage,
  listEnquiries,
  updateEnquiry,
  deleteEnquiry,
  getSettings,
  updateSettings,
};
