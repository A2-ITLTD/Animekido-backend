const express = require('express');
const router = express.Router();
const { protect, isModeratorOrAdmin } = require('../middleware/authMiddleware');
const { uploadBannerSale } = require('../config/cloudinary');
const {
  getPublicBanner,
  getAdminBanner,
  updateBanner,
} = require('../controllers/flashSaleBannerController');

// PUBLIC
router.get('/', getPublicBanner);

// PROTECTED — ADMIN / MODERATOR
router.use(protect);
router.get('/admin', isModeratorOrAdmin, getAdminBanner);
router.put('/admin', isModeratorOrAdmin, uploadBannerSale.single('bgImage'), updateBanner);

module.exports = router;
