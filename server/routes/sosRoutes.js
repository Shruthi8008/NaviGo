const express = require('express');
const router = express.Router();
const { triggerSOS, getContacts, addContact, removeContact } = require('../controllers/sosController');

router.post('/trigger', triggerSOS);
router.get('/contacts', getContacts);
router.post('/contacts', addContact);
router.delete('/contacts/:id', removeContact);

module.exports = router;
