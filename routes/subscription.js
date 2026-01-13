const express = require('express');
const router = express.Router();
const Subscription = require('../models/Subscription');

// POST /api/subscribe - Create a new subscription
router.post('/subscribe', async (req, res) => {
  try {
    const { email, projectName } = req.body;

    // Validate input
    if (!email || !projectName) {
      return res.status(400).json({
        success: false,
        message: 'Email and project name are required'
      });
    }


    const existingSubscription = await Subscription.findOne({ email, projectName });
    console.log(existingSubscription);
    
    if (existingSubscription) {
      return res.status(409).json({
        success: false,
        message: 'You are already subscribed to this project'
      });
    }

    // Create subscription
    const subscription = new Subscription({
      email,
      projectName
    });

    await subscription.save();

    res.status(201).json({
      success: true,
      message: 'Successfully subscribed! We will notify you when the project launches.',
      data: {
        email: subscription.email,
        projectName: subscription.projectName,
        subscribedAt: subscription.subscribedAt
      }
    });

  } catch (error) {
    // Handle duplicate subscription
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'You are already subscribed to this project'
      });
    }

    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }

    // Handle other errors
    console.error('Subscription error:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while processing your subscription'
    });
  }
});

// GET /api/subscriptions - Get all subscriptions (optional - for admin)
router.get('/subscriptions', async (req, res) => {
  try {
    const { projectName } = req.query;
    
    const filter = projectName ? { projectName } : {};
    const subscriptions = await Subscription.find(filter).sort({ subscribedAt: -1 });

    res.status(200).json({
      success: true,
      count: subscriptions.length,
      data: subscriptions
    });
  } catch (error) {
    console.error('Error fetching subscriptions:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while fetching subscriptions'
    });
  }
});

// GET /api/subscriptions/:id - Get a single subscription
router.get('/subscriptions/:id', async (req, res) => {
  try {
    const subscription = await Subscription.findById(req.params.id);

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: 'Subscription not found'
      });
    }

    res.status(200).json({
      success: true,
      data: subscription
    });
  } catch (error) {
    console.error('Error fetching subscription:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while fetching the subscription'
    });
  }
});

// DELETE /api/subscriptions/:id - Delete a subscription (unsubscribe)
router.delete('/subscriptions/:id', async (req, res) => {
  try {
    const subscription = await Subscription.findByIdAndDelete(req.params.id);

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: 'Subscription not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Successfully unsubscribed'
    });
  } catch (error) {
    console.error('Error deleting subscription:', error);
    res.status(500).json({
      success: false,
      message: 'An error occurred while unsubscribing'
    });
  }
});

module.exports = router;
