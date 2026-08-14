const Feedback = require('../models/Feedback');
const { sendSuccess, sendError } = require('../utils/responseHelper');
const { getConfig } = require('../services/configService');

// In-memory fallback list for zero-downtime execution when DB is offline
const inMemoryFeedbackStore = [];

const submitFeedback = async (req, res) => {
  try {
    const { routeId, rating, safetyRating, comment, tags = [], images } = req.body;

    // Validate submitted tags against dynamic AppConfig
    let allowedTags = [];
    try {
      allowedTags = await getConfig('feedback_tags');
    } catch (e) {
      allowedTags = ['well-lit', 'dark-area', 'police-nearby', 'cctv-visible', 'crowded', 'isolated', 'safe-to-travel', 'avoid-at-night', 'good-road', 'accident-prone', 'harassment-reported'];
    }

    if (tags && Array.isArray(tags) && allowedTags && allowedTags.length > 0) {
      const invalidTags = tags.filter((t) => !allowedTags.includes(t));
      if (invalidTags.length > 0) {
        return sendError(res, `Invalid feedback tags: ${invalidTags.join(', ')}`, 400);
      }
    }

    let newFeedback = null;
    if (Feedback.db && Feedback.db.readyState === 1) {
      newFeedback = await Feedback.create({
        user: req.user ? req.user.id : null,
        routeId: routeId || 'default_route',
        rating: rating || 5,
        safetyRating: safetyRating || rating || 5,
        comment: comment || '',
        tags: tags || [],
        images: images || [],
      });
    } else {
      newFeedback = {
        _id: 'fb_' + Date.now(),
        user: { name: req.user ? req.user.name : 'Verified Traveler', initials: 'VT' },
        routeId: routeId || 'default_route',
        rating: rating || 5,
        safetyRating: safetyRating || rating || 5,
        comment: comment || '',
        tags: tags || [],
        helpfulVotes: 0,
        createdAt: new Date().toISOString(),
      };
      inMemoryFeedbackStore.unshift(newFeedback);
    }

    return sendSuccess(res, newFeedback, 'Feedback submitted successfully', 201);
  } catch (err) {
    console.error('[Feedback Controller Submit Error]', err.message);
    return sendError(res, 'Failed to submit feedback', 500, err);
  }
};

const getRouteFeedback = async (req, res) => {
  try {
    const { routeId } = req.params;
    let limit = 10;
    try {
      const paginationConfig = await getConfig('pagination');
      limit = parseInt(req.query.limit, 10) || paginationConfig.feedback_limit || 10;
    } catch (e) {}

    const page = parseInt(req.query.page, 10) || 1;
    const skip = (page - 1) * limit;

    let feedbacks = [];
    let totalCount = 0;

    if (Feedback.db && Feedback.db.readyState === 1) {
      try {
        const query = routeId && routeId !== 'all' ? { routeId } : {};
        totalCount = await Feedback.countDocuments(query);
        feedbacks = await Feedback.find(query)
          .populate('user', 'name profilePic')
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(limit);
      } catch (dbErr) {
        console.warn('[Feedback DB Query Warning]', dbErr.message);
      }
    }

    // Fallback to in-memory store if DB query returned nothing or DB offline
    if ((!feedbacks || feedbacks.length === 0) && inMemoryFeedbackStore.length > 0) {
      const filtered = routeId && routeId !== 'all'
        ? inMemoryFeedbackStore.filter((f) => f.routeId === routeId)
        : inMemoryFeedbackStore;
      totalCount = filtered.length;
      feedbacks = filtered.slice(skip, skip + limit);
    }

    const tagFrequency = {};
    feedbacks.forEach((f) => {
      if (f.tags && Array.isArray(f.tags)) {
        f.tags.forEach((tag) => {
          tagFrequency[tag] = (tagFrequency[tag] || 0) + 1;
        });
      }
    });

    const avgRating =
      feedbacks.length > 0
        ? +(feedbacks.reduce((sum, f) => sum + (f.safetyRating || f.rating || 0), 0) / feedbacks.length).toFixed(1)
        : 0;

    return sendSuccess(res, {
      routeId: routeId || 'all',
      totalCount,
      averageRating: avgRating,
      page,
      limit,
      tagFrequency,
      feedbacks,
    });
  } catch (err) {
    console.error('[Feedback Controller Get Error]', err.message);
    return sendError(res, 'Failed to fetch feedback', 500, err);
  }
};

const getAllFeedback = async (req, res) => {
  req.params.routeId = 'all';
  return getRouteFeedback(req, res);
};

const markHelpful = async (req, res) => {
  try {
    const { id } = req.params;
    let item = null;

    if (Feedback.db && Feedback.db.readyState === 1) {
      try {
        item = await Feedback.findByIdAndUpdate(id, { $inc: { helpfulVotes: 1 } }, { new: true });
      } catch (e) {}
    }

    if (!item) {
      const memItem = inMemoryFeedbackStore.find((f) => f._id === id);
      if (memItem) {
        memItem.helpfulVotes = (memItem.helpfulVotes || 0) + 1;
        item = memItem;
      }
    }

    return sendSuccess(
      res,
      { id, helpfulVotes: item ? item.helpfulVotes : 1 },
      'Marked as helpful'
    );
  } catch (err) {
    return sendError(res, 'Failed to vote', 500, err);
  }
};

module.exports = {
  submitFeedback,
  getRouteFeedback,
  getAllFeedback,
  markHelpful,
};
