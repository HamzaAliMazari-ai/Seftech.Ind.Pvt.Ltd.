const express = require('express');
const {
  getBootstrap,
  getPageBySlug,
  getServices,
  getServiceBySlug,
  getProjects,
  getProjectBySlug,
  getSugarPlants,
  createEnquiry,
  getSitemapXml,
} = require('../controllers/publicController');

const router = express.Router();

router.get('/bootstrap', getBootstrap);
router.get('/pages/:slug', getPageBySlug);
router.get('/services', getServices);
router.get('/services/:slug', getServiceBySlug);
router.get('/projects', getProjects);
router.get('/projects/:slug', getProjectBySlug);
router.get('/sugar-plants', getSugarPlants);
router.post('/enquiries', createEnquiry);
router.get('/sitemap.xml', getSitemapXml);

module.exports = router;
