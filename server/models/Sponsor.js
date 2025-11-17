const mongoose = require('mongoose');
const { SPONSOR_TIERS } = require('../config/constants');

/**
 * Sponsor Schema for MongoDB
 */
const sponsorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100,
    unique: true,
  },
  tier: {
    type: String,
    enum: Object.values(SPONSOR_TIERS),
    required: true,
  },
  description: {
    type: String,
    maxlength: 500,
    default: '',
  },
  logo: {
    type: String,
    default: null,
  },
  website: {
    type: String,
    default: null,
  },
  contact: {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      match: /^[0-9]{10}$/,
    },
    address: {
      type: String,
      required: true,
    },
  },
  activationDetails: {
    type: {
      type: String,
      enum: ['banner', 'booth', 'digital', 'product', 'other'],
      required: true,
    },
    description: {
      type: String,
      required: true,
      maxlength: 500,
    },
    assets: [{
      type: String,
      description: String,
      url: String,
    }],
    events: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
    }],
  },
  contract: {
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    value: {
      type: String,
      required: true,
    },
    terms: {
      type: String,
      maxlength: 1000,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  analytics: {
    views: {
      type: Number,
      default: 0,
    },
    clicks: {
      type: Number,
      default: 0,
    },
    impressions: {
      type: Number,
      default: 0,
    },
    lastUpdated: {
      type: Date,
      default: Date.now,
    },
  },
  benefits: [{
    title: String,
    description: String,
    value: String,
  }],
  requirements: [{
    title: String,
    description: String,
    fulfilled: {
      type: Boolean,
      default: false,
    },
  }],
  isActive: {
    type: Boolean,
    default: true,
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  verifiedAt: {
    type: Date,
    default: null,
  },
  verifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
});

// Indexes for better query performance
sponsorSchema.index({ name: 1 });
sponsorSchema.index({ tier: 1 });
sponsorSchema.index({ isActive: 1 });
sponsorSchema.index({ isVerified: 1 });
sponsorSchema.index({ 'contract.isActive': 1 });
sponsorSchema.index({ createdAt: -1 });
sponsorSchema.index({ name: 'text', description: 'text' });

// Virtuals
sponsorSchema.virtual('isContractActive').get(function() {
  if (!this.contract.isActive) return false;
  const now = new Date();
  return this.contract.startDate <= now && this.contract.endDate >= now;
});

sponsorSchema.virtual('contractDuration').get(function() {
  const start = new Date(this.contract.startDate);
  const end = new Date(this.contract.endDate);
  const diffTime = Math.abs(end - start);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
});

sponsorSchema.virtual('daysUntilExpiry').get(function() {
  if (!this.isContractActive) return 0;
  const today = new Date();
  const expiryDate = new Date(this.contract.endDate);
  const diffTime = expiryDate - today;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
});

sponsorSchema.virtual('formattedContractDates').get(function() {
  return {
    start: this.contract.startDate.toLocaleDateString(),
    end: this.contract.endDate.toLocaleDateString(),
  };
});

sponsorSchema.virtual('totalAssets').get(function() {
  return this.activationDetails.assets.length;
});

// Pre-save middleware
sponsorSchema.pre('save', function(next) {
  // Update analytics timestamp
  if (this.isModified('analytics.views') || 
      this.isModified('analytics.clicks') || 
      this.isModified('analytics.impressions')) {
    this.analytics.lastUpdated = new Date();
  }
  
  next();
});

// Static methods
sponsorSchema.statics.findByTier = function(tier) {
  return this.find({ tier, isActive: true, isVerified: true });
};

sponsorSchema.statics.findActive = function() {
  return this.find({ 
    isActive: true, 
    isVerified: true,
    'contract.isActive': true 
  });
};

sponsorSchema.statics.findExpiring = function(days = 30) {
  const expiryDate = new Date();
  expiryDate.setDate(expiryDate.getDate() + days);
  
  return this.find({
    isActive: true,
    isVerified: true,
    'contract.endDate': { $lte: expiryDate },
    'contract.isActive': true,
  });
};

sponsorSchema.statics.findByEvent = function(eventId) {
  return this.find({
    'activationDetails.events': eventId,
    isActive: true,
    isVerified: true,
  });
};

sponsorSchema.statics.getTierStatistics = function() {
  return this.aggregate([
    { $match: { isActive: true, isVerified: true } },
    {
      $group: {
        _id: '$tier',
        count: { $sum: 1 },
        totalViews: { $sum: '$analytics.views' },
        totalClicks: { $sum: '$analytics.clicks' },
        totalImpressions: { $sum: '$analytics.impressions' },
      },
    },
    { $sort: { count: -1 } },
  ]);
};

sponsorSchema.statics.getTopPerformers = function(limit = 10) {
  return this.aggregate([
    { $match: { isActive: true, isVerified: true } },
    {
      $addFields: {
        engagementScore: {
          $add: [
            { $multiply: ['$analytics.views', 1] },
            { $multiply: ['$analytics.clicks', 5] },
            { $multiply: ['$analytics.impressions', 0.5] },
          ],
        },
      },
    },
    { $sort: { engagementScore: -1 } },
    { $limit: limit },
    {
      $project: {
        name: 1,
        tier: 1,
        logo: 1,
        website: 1,
        'analytics.views': 1,
        'analytics.clicks': 1,
        'analytics.impressions': 1,
        engagementScore: 1,
      },
    },
  ]);
};

// Instance methods
sponsorSchema.methods.updateAnalytics = function(type, increment = 1) {
  if (this.analytics.hasOwnProperty(type)) {
    this.analytics[type] += increment;
    this.analytics.lastUpdated = new Date();
  }
  return this.save();
};

sponsorSchema.methods.addToEvent = function(eventId) {
  if (!this.activationDetails.events.includes(eventId)) {
    this.activationDetails.events.push(eventId);
  }
  return this.save();
};

sponsorSchema.methods.removeFromEvent = function(eventId) {
  this.activationDetails.events = this.activationDetails.events.filter(
    event => event.toString() !== eventId.toString()
  );
  return this.save();
};

sponsorSchema.methods.addAsset = function(asset) {
  this.activationDetails.assets.push(asset);
  return this.save();
};

sponsorSchema.methods.removeAsset = function(assetId) {
  this.activationDetails.assets = this.activationDetails.assets.filter(
    asset => asset._id.toString() !== assetId.toString()
  );
  return this.save();
};

sponsorSchema.methods.addBenefit = function(title, description, value) {
  this.benefits.push({ title, description, value });
  return this.save();
};

sponsorSchema.methods.addRequirement = function(title, description) {
  this.requirements.push({ title, description, fulfilled: false });
  return this.save();
};

sponsorSchema.methods.fulfillRequirement = function(requirementIndex) {
  if (this.requirements[requirementIndex]) {
    this.requirements[requirementIndex].fulfilled = true;
  }
  return this.save();
};

sponsorSchema.methods.extendContract = function(newEndDate, newValue) {
  this.contract.endDate = newEndDate;
  if (newValue) {
    this.contract.value = newValue;
  }
  return this.save();
};

sponsorSchema.methods.activateContract = function() {
  this.contract.isActive = true;
  return this.save();
};

sponsorSchema.methods.deactivateContract = function() {
  this.contract.isActive = false;
  return this.save();
};

sponsorSchema.methods.verify = function(verifiedBy) {
  this.isVerified = true;
  this.verifiedAt = new Date();
  this.verifiedBy = verifiedBy;
  return this.save();
};

// Query helper methods
sponsorSchema.query.active = function() {
  return this.where({ isActive: true });
};

sponsorSchema.query.verified = function() {
  return this.where({ isVerified: true });
};

sponsorSchema.query.byTier = function(tier) {
  return this.where({ tier });
};

sponsorSchema.query.withActiveContract = function() {
  return this.where({ 'contract.isActive': true });
};

// Aggregation helpers
sponsorSchema.statics.getSponsorStatistics = function() {
  return this.aggregate([
    { $match: { isActive: true } },
    {
      $group: {
        _id: null,
        totalSponsors: { $sum: 1 },
        verifiedSponsors: {
          $sum: {
            $cond: ['$isVerified', 1, 0],
          },
        },
        activeContracts: {
          $sum: {
            $cond: ['$contract.isActive', 1, 0],
          },
        },
        totalViews: { $sum: '$analytics.views' },
        totalClicks: { $sum: '$analytics.clicks' },
        totalImpressions: { $sum: '$analytics.impressions' },
      },
    },
  ]);
};

sponsorSchema.statics.getMonthlyAnalytics = function(months = 12) {
  const startDate = new Date();
  startDate.setMonth(startDate.getMonth() - months);
  
  return this.aggregate([
    { $match: { isActive: true, isVerified: true } },
    {
      $group: {
        _id: {
          year: { $year: '$createdAt' },
          month: { $month: '$createdAt' },
        },
        newSponsors: { $sum: 1 },
        totalViews: { $sum: '$analytics.views' },
        totalClicks: { $sum: '$analytics.clicks' },
      },
    },
    { $sort: { '_id.year': -1, '_id.month': -1 } },
    { $limit: months },
  ]);
};

const Sponsor = mongoose.model('Sponsor', sponsorSchema);

module.exports = Sponsor;