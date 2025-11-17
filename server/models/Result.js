const mongoose = require('mongoose');

/**
 * Result Schema for MongoDB
 */
const resultSchema = new mongoose.Schema({
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true,
    index: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  club: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Club',
    default: null,
  },
  position: {
    type: Number,
    required: true,
    min: 1,
  },
  totalTime: {
    type: String,
    required: true,
  },
  totalTimeInSeconds: {
    type: Number,
    required: true,
    min: 0,
  },
  splits: [{
    name: String,
    time: String,
    timeInSeconds: Number,
    distance: Number,
  }],
  penalties: {
    type: Number,
    default: 0,
    min: 0,
  },
  penaltyDetails: [{
    type: String,
    description: String,
    timePenalty: Number,
  }],
  status: {
    type: String,
    enum: ['completed', 'dnf', 'dq', 'dns'],
    default: 'completed',
  },
  points: {
    type: Number,
    default: 0,
    min: 0,
  },
  certificateUrl: {
    type: String,
    default: null,
  },
  verified: {
    type: Boolean,
    default: false,
  },
  verifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  verifiedAt: {
    type: Date,
    default: null,
  },
  notes: {
    type: String,
    maxlength: 500,
  },
  raceData: {
    watchData: String,
    rawData: mongoose.Schema.Types.Mixed,
    trackingUrl: String,
  },
  published: {
    type: Boolean,
    default: false,
  },
  publishedAt: {
    type: Date,
    default: null,
  },
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
});

// Indexes for better query performance
resultSchema.index({ event: 1, position: 1 });
resultSchema.index({ user: 1, event: 1 });
resultSchema.index({ club: 1 });
resultSchema.index({ status: 1 });
resultSchema.index({ verified: 1 });
resultSchema.index({ published: 1 });
resultSchema.index({ points: -1 });
resultSchema.index({ totalTimeInSeconds: 1 });
resultSchema.index({ createdAt: -1 });

// Compound indexes
resultSchema.index({ event: 1, user: 1 }, { unique: true });
resultSchema.index({ event: 1, position: 1, status: 1 });
resultSchema.index({ club: 1, points: -1 });

// Virtuals
resultSchema.virtual('formattedTime').get(function() {
  return this.totalTime;
});

resultSchema.virtual('isPodiumFinish').get(function() {
  return this.position <= 3 && this.status === 'completed';
});

resultSchema.virtual('certificateType').get(function() {
  if (this.status !== 'completed') return 'participation';
  if (this.position === 1) return 'winner';
  if (this.position <= 3) return 'achievement';
  return 'completion';
});

resultSchema.virtual('pointsEarned').get(function() {
  if (this.status !== 'completed') return 0;
  
  // Points calculation based on position
  const basePoints = {
    1: 100,
    2: 80,
    3: 60,
    4: 50,
    5: 40,
    6: 30,
    7: 20,
    8: 15,
    9: 10,
    10: 5,
  };
  
  return basePoints[this.position] || 0;
});

// Pre-save middleware
resultSchema.pre('save', function(next) {
  // Calculate points based on position
  if (this.isModified('position') || this.isModified('status')) {
    this.points = this.pointsEarned;
  }
  
  // Auto-verify if status is completed and no penalties
  if (this.status === 'completed' && this.penalties === 0 && !this.verified) {
    this.verified = true;
    this.verifiedAt = new Date();
  }
  
  next();
});

// Static methods
resultSchema.statics.findByEvent = function(eventId) {
  return this.find({ event: eventId })
    .populate('user', 'name email profilePicture')
    .populate('club', 'name city')
    .sort({ position: 1 });
};

resultSchema.statics.findByUser = function(userId) {
  return this.find({ user: userId })
    .populate('event', 'name date city')
    .populate('club', 'name city')
    .sort({ createdAt: -1 });
};

resultSchema.statics.findByClub = function(clubId) {
  return this.find({ club: clubId, status: 'completed' })
    .populate('event', 'name date city')
    .populate('user', 'name')
    .sort({ createdAt: -1 });
};

resultSchema.statics.findVerified = function() {
  return this.find({ verified: true });
};

resultSchema.statics.findPublished = function() {
  return this.find({ published: true });
};

resultSchema.statics.getEventLeaderboard = function(eventId) {
  return this.find({ 
    event: eventId, 
    status: 'completed',
    verified: true 
  })
    .populate('user', 'name email profilePicture')
    .populate('club', 'name city logo')
    .sort({ position: 1 });
};

resultSchema.statics.getClubLeaderboard = function(clubId) {
  return this.find({ 
    club: clubId, 
    status: 'completed',
    verified: true 
  })
    .populate('event', 'name date city')
    .populate('user', 'name')
    .sort({ createdAt: -1 });
};

// Instance methods
resultSchema.methods.verify = function(verifiedBy) {
  this.verified = true;
  this.verifiedBy = verifiedBy;
  this.verifiedAt = new Date();
  return this.save();
};

resultSchema.methods.publish = function() {
  this.published = true;
  this.publishedAt = new Date();
  return this.save();
};

resultSchema.methods.addPenalty = function(type, description, timePenalty) {
  this.penalties += 1;
  this.penaltyDetails.push({
    type,
    description,
    timePenalty,
  });
  return this.save();
};

resultSchema.methods.addSplit = function(name, time, distance) {
  const timeInSeconds = this.timeToSeconds(time);
  this.splits.push({
    name,
    time,
    timeInSeconds,
    distance,
  });
  return this.save();
};

resultSchema.methods.updateCertificateUrl = function(url) {
  this.certificateUrl = url;
  return this.save();
};

resultSchema.methods.timeToSeconds = function(timeString) {
  if (!timeString) return 0;
  
  const parts = timeString.split(':');
  if (parts.length === 2) {
    // MM:SS format
    return parseInt(parts[0]) * 60 + parseInt(parts[1]);
  } else if (parts.length === 3) {
    // HH:MM:SS format
    return parseInt(parts[0]) * 3600 + parseInt(parts[1]) * 60 + parseInt(parts[2]);
  }
  
  return 0;
};

resultSchema.methods.secondsToTime = function(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  
  if (hours > 0) {
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  
  return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

// Query helper methods
resultSchema.query.verified = function() {
  return this.where({ verified: true });
};

resultSchema.query.published = function() {
  return this.where({ published: true });
};

resultSchema.query.completed = function() {
  return this.where({ status: 'completed' });
};

resultSchema.query.byEvent = function(eventId) {
  return this.where({ event: eventId });
};

resultSchema.query.byUser = function(userId) {
  return this.where({ user: userId });
};

resultSchema.query.byClub = function(clubId) {
  return this.where({ club: clubId });
};

// Aggregation helpers
resultSchema.statics.getEventStatistics = function(eventId) {
  const mongoose = require('mongoose');
  return this.aggregate([
    { $match: { event: new mongoose.Types.ObjectId(eventId) } },
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
        averageTime: { $avg: '$totalTimeInSeconds' },
        bestTime: { $min: '$totalTimeInSeconds' },
        totalPoints: { $sum: '$points' },
      },
    },
  ]);
};

resultSchema.statics.getUserStatistics = function(userId) {
  const mongoose = require('mongoose');
  return this.aggregate([
    { $match: { user: new mongoose.Types.ObjectId(userId), status: 'completed' } },
    {
      $group: {
        _id: null,
        totalEvents: { $sum: 1 },
        totalPoints: { $sum: '$points' },
        averagePosition: { $avg: '$position' },
        bestPosition: { $min: '$position' },
        totalTime: { $sum: '$totalTimeInSeconds' },
        averageTime: { $avg: '$totalTimeInSeconds' },
        podiumFinishes: {
          $sum: {
            $cond: [{ $lte: ['$position', 3] }, 1, 0],
          },
        },
      },
    },
  ]);
};

resultSchema.statics.getClubStatistics = function(clubId) {
  const mongoose = require('mongoose');
  return this.aggregate([
    { $match: { club: new mongoose.Types.ObjectId(clubId), status: 'completed' } },
    {
      $group: {
        _id: null,
        totalEvents: { $sum: 1 },
        totalPoints: { $sum: '$points' },
        totalParticipants: { $addToSet: '$user' },
        averagePosition: { $avg: '$position' },
        podiumFinishes: {
          $sum: {
            $cond: [{ $lte: ['$position', 3] }, 1, 0],
          },
        },
      },
    },
    {
      $addFields: {
        uniqueParticipants: { $size: '$totalParticipants' },
      },
    },
    {
      $project: {
        totalEvents: 1,
        totalPoints: 1,
        uniqueParticipants: 1,
        averagePosition: 1,
        podiumFinishes: 1,
      },
    },
  ]);
};

resultSchema.statics.getOverallLeaderboard = function(limit = 100) {
  return this.aggregate([
    { $match: { status: 'completed', verified: true } },
    {
      $group: {
        _id: '$user',
        totalPoints: { $sum: '$points' },
        totalEvents: { $sum: 1 },
        averagePosition: { $avg: '$position' },
        bestPosition: { $min: '$position' },
        podiumFinishes: {
          $sum: {
            $cond: [{ $lte: ['$position', 3] }, 1, 0],
          },
        },
        totalTime: { $sum: '$totalTimeInSeconds' },
        averageTime: { $avg: '$totalTimeInSeconds' },
      },
    },
    { $sort: { totalPoints: -1, averagePosition: 1 } },
    { $limit: limit },
    {
      $lookup: {
        from: 'users',
        localField: '_id',
        foreignField: '_id',
        as: 'userInfo',
      },
    },
    { $unwind: '$userInfo' },
    {
      $lookup: {
        from: 'clubs',
        localField: 'userInfo.club',
        foreignField: '_id',
        as: 'clubInfo',
      },
    },
    {
      $unwind: {
        path: '$clubInfo',
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $project: {
        userId: '$_id',
        name: '$userInfo.name',
        email: '$userInfo.email',
        profilePicture: '$userInfo.profilePicture',
        totalPoints: 1,
        totalEvents: 1,
        averagePosition: 1,
        bestPosition: 1,
        podiumFinishes: 1,
        totalTime: 1,
        averageTime: 1,
        'clubInfo.name': 1,
        'clubInfo.city': 1,
      },
    },
  ]);
};

const Result = mongoose.model('Result', resultSchema);

module.exports = Result;