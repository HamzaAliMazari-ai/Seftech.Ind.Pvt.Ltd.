const { z } = require('zod');
const prisma = require('../config/prisma');
const { sendEnquiryNotification } = require('../config/mailer');
const asyncHandler = require('../utils/asyncHandler');

const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Name is required').max(120),
  company: z.string().trim().max(150).optional().or(z.literal('')),
  email: z.string().trim().email('Valid email address is required'),
  phone: z.string().trim().min(6, 'Valid phone number is required').max(40),
  sector: z.string().trim().min(2, 'Project sector is required').max(120),
  subject: z.string().trim().max(160).optional().or(z.literal('')),
  message: z.string().trim().min(10, 'Please describe your enquiry (min 10 characters)').max(4000),
});

const getBootstrap = asyncHandler(async (_req, res) => {
  const [settings, navigation, featuredProjects, services] = await Promise.all([
    prisma.siteSetting.findFirst(),
    prisma.navigationItem.findMany({
      where: { isActive: true },
      orderBy: [{ location: 'asc' }, { displayOrder: 'asc' }],
    }),
    prisma.project.findMany({
      where: { isPublished: true, featured: true },
      orderBy: [{ displayOrder: 'asc' }, { id: 'asc' }],
      include: { images: { orderBy: { displayOrder: 'asc' } } },
    }),
    prisma.service.findMany({
      where: { isPublished: true },
      orderBy: [{ displayOrder: 'asc' }, { id: 'asc' }],
    }),
  ]);

  return res.json({ settings, navigation, featuredProjects, services });
});

const getPageBySlug = asyncHandler(async (req, res) => {
  const page = await prisma.pageContent.findUnique({
    where: { slug: req.params.slug },
  });
  if (!page) {
    return res.status(404).json({ error: 'Page not found.' });
  }
  return res.json({ page });
});

const getServices = asyncHandler(async (_req, res) => {
  const services = await prisma.service.findMany({
    where: { isPublished: true },
    orderBy: [{ displayOrder: 'asc' }, { id: 'asc' }],
  });
  return res.json({ services });
});

const getServiceBySlug = asyncHandler(async (req, res) => {
  const service = await prisma.service.findFirst({
    where: { slug: req.params.slug, isPublished: true },
  });
  if (!service) {
    return res.status(404).json({ error: 'Service not found.' });
  }
  return res.json({ service });
});

const getProjects = asyncHandler(async (req, res) => {
  const { category, status, featured, search } = req.query;
  const where = { isPublished: true };

  if (category && category !== 'ALL') {
    where.category = String(category);
  }
  if (status && status !== 'ALL') {
    where.status = String(status).toUpperCase();
  }
  if (featured === 'true') {
    where.featured = true;
  }
  if (search) {
    const q = String(search).trim();
    where.OR = [
      { title: { contains: q, mode: 'insensitive' } },
      { client: { contains: q, mode: 'insensitive' } },
      { location: { contains: q, mode: 'insensitive' } },
      { country: { contains: q, mode: 'insensitive' } },
    ];
  }

  const projects = await prisma.project.findMany({
    where,
    orderBy: [{ displayOrder: 'asc' }, { id: 'asc' }],
    include: { images: { orderBy: { displayOrder: 'asc' } } },
  });
  return res.json({ projects });
});

const getProjectBySlug = asyncHandler(async (req, res) => {
  const project = await prisma.project.findFirst({
    where: { slug: req.params.slug, isPublished: true },
    include: { images: { orderBy: { displayOrder: 'asc' } } },
  });
  if (!project) {
    return res.status(404).json({ error: 'Project not found.' });
  }
  return res.json({ project });
});

const getSugarPlants = asyncHandler(async (_req, res) => {
  const records = await prisma.sugarPlantRecord.findMany({
    orderBy: [{ displayOrder: 'asc' }, { srNo: 'asc' }],
  });
  return res.json({ records });
});

const createEnquiry = asyncHandler(async (req, res) => {
  const parsed = enquirySchema.parse(req.body);
  const enquiry = await prisma.contactEnquiry.create({
    data: {
      name: parsed.name,
      company: parsed.company || null,
      email: parsed.email,
      phone: parsed.phone,
      sector: parsed.sector,
      subject: parsed.subject || null,
      message: parsed.message,
    },
  });

  let emailDispatched = false;
  try {
    const mailResult = await sendEnquiryNotification(enquiry);
    emailDispatched = Boolean(mailResult?.sent);
  } catch (mailErr) {
    console.error('[Enquiry Mailer Warning]', mailErr.message);
  }

  return res.status(201).json({
    message: 'Thank you for your enquiry. Our engineering team will review and respond shortly.',
    enquiry: { id: enquiry.id, createdAt: enquiry.createdAt, emailDispatched },
  });
});

const getSitemapXml = asyncHandler(async (req, res) => {
  const baseUrl = `${req.protocol}://${req.get('host')}`;
  const [services, projects] = await Promise.all([
    prisma.service.findMany({ where: { isPublished: true }, select: { slug: true, updatedAt: true } }),
    prisma.project.findMany({ where: { isPublished: true }, select: { slug: true, updatedAt: true } }),
  ]);

  const staticPaths = ['/', '/about', '/services', '/projects', '/infrastructure', '/contact'];
  const urls = [
    ...staticPaths.map((p) => `<url><loc>${baseUrl}${p}</loc></url>`),
    ...services.map(
      (s) =>
        `<url><loc>${baseUrl}/services/${s.slug}</loc><lastmod>${s.updatedAt.toISOString()}</lastmod></url>`
    ),
    ...projects.map(
      (p) =>
        `<url><loc>${baseUrl}/projects/${p.slug}</loc><lastmod>${p.updatedAt.toISOString()}</lastmod></url>`
    ),
  ];

  res.header('Content-Type', 'application/xml');
  return res.send(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`
  );
});

module.exports = {
  getBootstrap,
  getPageBySlug,
  getServices,
  getServiceBySlug,
  getProjects,
  getProjectBySlug,
  getSugarPlants,
  createEnquiry,
  getSitemapXml,
};
