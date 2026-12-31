const FlashSaleBanner = require('../models/FlashSaleBanner');
const { cloudinary } = require('../config/cloudinary');

const getOrCreateBanner = async () => {
  let banner = await FlashSaleBanner.findOne();
  if (!banner) {
    banner = await FlashSaleBanner.create({});
  }
  return banner;
};

// PUBLIC: Get flash sale banner config
const getPublicBanner = async (req, res) => {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate');
  try {
    const banner = await getOrCreateBanner();
    res.json({ success: true, data: banner });
  } catch (error) {
    console.error('Error fetching flash sale banner:', error);
    res.status(500).json({ success: false, error: 'Failed to load flash sale banner' });
  }
};

// ADMIN: Get flash sale banner config
const getAdminBanner = async (req, res) => {
  try {
    const banner = await getOrCreateBanner();
    res.json({ success: true, data: banner });
  } catch (error) {
    console.error('Error fetching admin flash sale banner:', error);
    res.status(500).json({ success: false, error: 'Failed to load flash sale banner' });
  }
};

// ADMIN: Update flash sale banner config (+ optional Cloudinary image)
const updateBanner = async (req, res) => {
  try {
    const banner = await getOrCreateBanner();
    const {
      badgeText,
      title,
      titleHighlight,
      subtitle,
      startTime,
      endTime,
      showTimer,
      isActive,
      removeBgImage,
    } = req.body;

    if (typeof badgeText === 'string') banner.badgeText = badgeText.trim();
    if (typeof title === 'string') banner.title = title.trim();
    if (typeof titleHighlight === 'string') banner.titleHighlight = titleHighlight.trim();
    if (typeof subtitle === 'string') banner.subtitle = subtitle.trim();

    if (startTime !== undefined) {
      banner.startTime = startTime ? new Date(startTime) : null;
    }
    if (endTime !== undefined) {
      banner.endTime = endTime ? new Date(endTime) : null;
    }
    if (showTimer !== undefined) {
      banner.showTimer = showTimer === true || showTimer === 'true';
    }
    if (isActive !== undefined) {
      banner.isActive = isActive === true || isActive === 'true';
    }

    // Remove existing image if requested
    if (removeBgImage === true || removeBgImage === 'true') {
      if (banner.bgImagePublicId) {
        await cloudinary.uploader.destroy(banner.bgImagePublicId).catch(() => {});
      }
      banner.bgImageUrl = '';
      banner.bgImagePublicId = '';
    }

    // Upload new background image if provided via Multer/Cloudinary
    if (req.file) {
      if (banner.bgImagePublicId) {
        await cloudinary.uploader.destroy(banner.bgImagePublicId).catch(() => {});
      }
      banner.bgImageUrl = req.file.path || req.file.secure_url || '';
      banner.bgImagePublicId = req.file.filename || req.file.public_id || '';
    }

    if (req.user?._id) {
      banner.updatedBy = req.user._id;
    }

    await banner.save();
    res.json({ success: true, data: banner, message: 'Flash sale banner updated' });
  } catch (error) {
    console.error('Error updating flash sale banner:', error);
    res.status(500).json({ success: false, error: 'Failed to update flash sale banner' });
  }
};

module.exports = {
  getPublicBanner,
  getAdminBanner,
  updateBanner,
};
