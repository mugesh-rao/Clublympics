const mongoose = require('mongoose');
const { CITIES } = require('../config/constants');

/**
 * Club Schema for MongoDB
 */
const clubSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100,
    unique: true,
  },
  city: {
    type: String,
    enum: Object.values(CITIES),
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
  socialMedia: {
    facebook: {
      type: String,
      default: null,
    },
    instagram: {
      type: String,
      default: null,
    },
    twitter: {
      type: String,
      default: null,
    },
    youtube: {
      type: String,
      default: null,
    },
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
  members: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    joinedAt: {
      type: Date,
      default: Date.now,
    },
    role: {
      type: String,
      enum: ['member', 'captain', 'manager'],
      default: 'member',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  }],
  achievements: [{
    title: String,
    description: String,
    date: Date,
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
    },
    position: Number,
  }],
  statistics: {
    totalMembers: {
      type: Number,
      default: 0,
    },
    activeMembers: {
      type: Number,
      default: 0,
    },
    totalPoints: {
      type: Number,
      default: 0,
    },
    eventsParticipated: {
      type: Number,
      default: 0,
    },
    podiumFinishes: {
      type: Number,
      default: 0,
    },
    bestPosition: {
      type: Number,
      default: null,
    },
  },
  territory: {
    owned: {
      type: Boolean,
      default: false,
    },
    acquiredAt: {
      type: Date,
      default: null,
    },
    eventsWon: {
      type: Number,
      default: 0,
    },
    lastDefense: {
      type: Date,
      default: null,
    },
  },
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
  foundedAt: {
    type: Date,
    default: Date.now,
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
clubSchema.index({ name: 1 });
clubSchema.index({ city: 1 });
clubSchema.index({ isActive: 1 });
clubSchema.index({ isVerified: 1 });
clubSchema.index({ 'statistics.totalPoints': -1 });
clubSchema.index({ createdAt: -1 });
clubSchema.index({ name: 'text', description: 'text' });

// Virtuals
clubSchema.virtual('memberCount').get(function() {
  return this.members.filter(member => member.isActive).length;
});

clubSchema.virtual('activeMemberCount').get(function() {
  return this.members.filter(member => member.isActive).length;
});

clubSchema.virtual('captain').get(function() {
  return this.members.find(member => member.role === 'captain' && member.isActive);
});

clubSchema.virtual('managers').get(function() {
  return this.members.filter(member => member.role === 'manager' && member.isActive);
});

clubSchema.virtual('regularMembers').get(function() {
  return this.members.filter(member => member.role === 'member' && member.isActive);
});

clubSchema.virtual('formattedFoundedDate').get(function() {
  return this.foundedAt.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
});

clubSchema.virtual('hasTerritory').get(function() {
  return this.territory.owned;
});

// Pre-save middleware
clubSchema.pre('save', function(next) {
  // Update member counts
  this.statistics.totalMembers = this.members.length;
  this.statistics.activeMembers = this.members.filter(member => member.isActive).length;
  
  next();
});

// Static methods
clubSchema.statics.findByCity = function(city) {
  return this.find({ city, isActive: true });
};

clubSchema.statics.findVerified = function() {
  return this.find({ isVerified: true, isActive: true });
};

clubSchema.statics.findWithTerritory = function() {
  return this.find({ 'territory.owned': true, isActive: true });
};

clubSchema.statics.findByUser = function(userId) {
  return this.find({ 'members.user': userId, isActive: true });
};

clubSchema.statics.getLeaderboard = function(limit = 50) {
  return this.find({ isActive: true, isVerified: true })
    .sort({ 'statistics.totalPoints': -1 })
    .limit(limit)
    .populate('createdBy', 'name email');
};

clubSchema.statics.getCityLeaderboard = function(city) {
  return this.find({ city, isActive: true, isVerified: true })
    .sort({ 'statistics.totalPoints': -1 })
    .populate('createdBy', 'name email');
};

// Instance methods
clubSchema.methods.addMember = function(userId, role = 'member') {
  // Check if user is already a member
  const existingMember = this.members.find(
    member => member.user.toString() === userId.toString()
  );
  
  if (existingMember) {
    if (!existingMember.isActive) {
      // Reactivate inactive member
      existingMember.isActive = true;
      existingMember.joinedAt = new Date();
      existingMember.role = role;
    } else {
      throw new Error('User is already an active member of this club');
    }
  } else {
    // Add new member
    this.members.push({
      user: userId,
      joinedAt: new Date(),
      role,
      isActive: true,
    });
  }
  
  return this.save();
};

clubSchema.methods.removeMember = function(userId) {
  const memberIndex = this.members.findIndex(
    member => member.user.toString() === userId.toString()
  );
  
  if (memberIndex === -1) {
    throw new Error('User is not a member of this club');
  }
  
  // Deactivate member instead of removing
  this.members[memberIndex].isActive = false;
  return this.save();
};

clubSchema.methods.updateMemberRole = function(userId, newRole) {
  const member = this.members.find(
    member => member.user.toString() === userId.toString() && member.isActive
  );
  
  if (!member) {
    throw new Error('Active member not found');
  }
  
  member.role = newRole;
  return this.save();
};

clubSchema.methods.isMember = function(userId) {
  return this.members.some(
    member => member.user.toString() === userId.toString() && member.isActive
  );
};

clubSchema.methods.getMemberRole = function(userId) {
  const member = this.members.find(
    member => member.user.toString() === userId.toString() && member.isActive
  );
  
  return member ? member.role : null;
};

clubSchema.methods.addAchievement = function(title, description, date, eventId, position) {
  this.achievements.push({
    title,
    description,
    date,
    event: eventId,
    position,
  });
  return this.save();
};

clubSchema.methods.updateStatistics = function(stats) {
  Object.keys(stats).forEach(key => {
    if (this.statistics.hasOwnProperty(key)) {
      this.statistics[key] = stats[key];
    }
  });
  return this.save();
};

clubSchema.methods.acquireTerritory = function() {
  this.territory.owned = true;
  this.territory.acquiredAt = new Date();
  this.territory.eventsWon += 1;
  this.territory.lastDefense = new Date();
  return this.save();
};

clubSchema.methods.loseTerritory = function() {
  this.territory.owned = false;
  return this.save();
};

clubSchema.methods.defendTerritory = function() {
  this.territory.lastDefense = new Date();
  return this.save();
};

clubSchema.methods.verify = function(verifiedBy) {
  this.isVerified = true;
  this.verifiedAt = new Date();
  this.verifiedBy = verifiedBy;
  return this.save();
};

// Query helper methods
clubSchema.query.active = function() {
  return this.where({ isActive: true });
};

clubSchema.query.verified = function() {
  return this.where({ isVerified: true });
};

clubSchema.query.inCity = function(city) {
  return this.where({ city });
};

clubSchema.query.withTerritory = function() {
  return this.where({ 'territory.owned': true });
};

// Aggregation helpers
clubSchema.statics.getClubStatistics = function() {
  return this.aggregate([
    { $match: { isActive: true } },
    {
      $group: {
        _id: null,
        totalClubs: { $sum: 1 },
        verifiedClubs: {
          $sum: {
            $cond: ['$isVerified', 1, 0],
          },
        },
        totalMembers: { $sum: '$statistics.totalMembers' },
        totalPoints: { $sum: '$statistics.totalPoints' },
        averagePoints: { $avg: '$statistics.totalPoints' },
        territoriesOwned: {
          $sum: {
            $cond: ['$territory.owned', 1, 0],
          },
        },
      },
    },
  ]);
};

clubSchema.statics.getCityStatistics = function() {
  return this.aggregate([
    { $match: { isActive: true } },
    {
      $group: {
        _id: '$city',
        totalClubs: { $sum: 1 },
        verifiedClubs: {
          $sum: {
            $cond: ['$isVerified', 1, 0],
          },
        },
        totalMembers: { $sum: '$statistics.totalMembers' },
        totalPoints: { $sum: '$statistics.totalPoints' },
        territoriesOwned: {
          $sum: {
            $cond: ['$territory.owned', 1, 0],
          },
        },
      },
    },
    { $sort: { totalPoints: -1 } },
  ]);
};

clubSchema.statics.getTopPerformers = function(limit = 10) {
  return this.aggregate([
    { $match: { isActive: true, isVerified: true } },
    { $sort: { 'statistics.totalPoints': -1 } },
    { $limit: limit },
    {
      $lookup: {
        from: 'users',
        localField: 'createdBy',
        foreignField: '_id',
        as: 'creator',
      },
    },
    { $unwind: '$creator' },
    {
      $project: {
        name: 1,
        city: 1,
        logo: 1,
        'statistics.totalPoints': 1,
        'statistics.totalMembers': 1,
        'statistics.eventsParticipated': 1,
        'statistics.podiumFinishes': 1,
        'territory.owned': 1,
        'creator.name': 1,
        'creator.email': 1,
      },
    },
  ]);
};

const Club = mongoose.model('Club', clubSchema);

module.exports = Club;