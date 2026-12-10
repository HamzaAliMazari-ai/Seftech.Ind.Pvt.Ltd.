const express = require('express');
const { requireAdmin } = require('../middleware/auth');
const { upload } = require('../config/upload');
const {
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
} = require('../controllers/adminController');

const router = express.Router();

router.use(requireAdmin);

router.get('/stats', getDashboardStats);

router.get('/pages', listPages);
router.put('/pages/:slug', updatePage);

router.get('/services', listServices);
router.post('/services', createService);
router.put('/services/:id', updateService);
router.delete('/services/:id', deleteService);

router.get('/projects', listProjects);
router.post('/projects', createProject);
router.put('/projects/:id', updateProject);
router.delete('/projects/:id', deleteProject);
router.post('/projects/:id/images', upload.single('image'), uploadProjectImage);
router.delete('/project-images/:imageId', deleteProjectImage);

router.get('/enquiries', listEnquiries);
router.patch('/enquiries/:id', updateEnquiry);
router.delete('/enquiries/:id', deleteEnquiry);

router.get('/settings', getSettings);
router.put('/settings', updateSettings);

module.exports = router;
