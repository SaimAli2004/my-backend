const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Stats = require('../models/Stats');
const Service = require('../models/Service');
const Contact = require('../models/Contact');
const ServiceRequest = require('../models/ServiceRequest');
const Portfolio = require('../models/Portfolio');
const devStore = require('../utils/devStore');

const isDbConnected = () => mongoose.connection.readyState === 1;

router.get('/stats', async (req, res) => {
  try {
    let stats = await Stats.findOne();
    if (!stats) {
      stats = await Stats.create({ projects: 0, clients: 0, countries: 0, years: 0 });
    }
    res.json(stats);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch stats', error: err.message });
  }
});

router.get('/services', async (req, res) => {
  try {
    const services = await Service.find({ active: true }).sort({ order: 1 });
    res.json(services);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch services', error: err.message });
  }
});

router.get('/portfolio', async (req, res) => {
  try {
    const { category } = req.query;
    const filter = { active: true };
    if (category && category !== 'all') {
      filter.category = category;
    }
    const items = await Portfolio.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch portfolio', error: err.message });
  }
});

router.post('/requests', async (req, res) => {
  try {
    const { serviceName, name, email, message } = req.body;
    if (!serviceName || !name || !email || !message) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    if (!isDbConnected()) {
      const request = devStore.addItem('requests', { serviceName, name, email, message });
      return res.status(201).json({ message: 'Request received successfully', id: request._id });
    }
    const request = await ServiceRequest.create({ serviceName, name, email, message });
    res.status(201).json({ message: 'Request received successfully', id: request._id });
  } catch (err) {
    res.status(500).json({ message: 'Failed to submit request', error: err.message });
  }
});

router.post('/contact', async (req, res) => {
  try {
    const { name, email, phone, company, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: 'Name, email, subject and message are required' });
    }
    if (!isDbConnected()) {
      const contact = devStore.addItem('contacts', { name, email, phone, company, subject, message });
      return res.status(201).json({ message: 'Contact message received successfully', id: contact._id });
    }
    const contact = await Contact.create({ name, email, phone, company, subject, message });
    res.status(201).json({ message: 'Contact message received successfully', id: contact._id });
  } catch (err) {
    res.status(500).json({ message: 'Failed to submit contact form', error: err.message });
  }
});

router.get('/contacts', async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.json(devStore.readCollection('contacts'));
    }
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch contacts', error: err.message });
  }
});

router.get('/requests/all', async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.json(devStore.readCollection('requests'));
    }
    const requests = await ServiceRequest.find().sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch requests', error: err.message });
  }
});

module.exports = router;
