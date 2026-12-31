const mongoose = require('mongoose');

const flashSaleBannerSchema = new mongoose.Schema(
  {
    bgImageUrl: {
      type: String,
      default: '',
      trim: true,
    },
    bgImagePublicId: {
      type: String,
      default: '',
      trim: true,
    },
    badgeText: {
      type: String,
      default: 'Limited Time',
      trim: true,
    },
    title: {
      type: String,
      default: 'Flash',
      trim: true,
    },
    titleHighlight: {
      type: String,
      default: 'Sale',
      trim: true,
    },
    subtitle: {
      type: String,
      default:
        "Grab them before they're gone. Deep discounts on our hottest anime figures — this sale won't last long.",
      trim: true,
    },
    startTime: {
      type: Date,
      default: null,
    },
    endTime: {
      type: Date,
      default: null,
    },
    showTimer: {
      type: Boolean,
      default: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('FlashSaleBanner', flashSaleBannerSchema);
