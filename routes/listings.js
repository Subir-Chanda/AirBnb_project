const express = require('express');
const router = express.Router();
const Listing = require('../models/listing');
const listingZodSchema = require('../validators/listing.validator');
// multer
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });


// contollers
const listingContoller=require("../controller/listing")

// INDEX
router.get('/',listingContoller.index);

// NEW
router.get('/new',listingContoller.getNew);

// CREATE
router.post('/new', upload.single("image"), listingContoller.postNew);

// SHOW
router.get('/:id',listingContoller.show);

// EDIT
router.get('/:id/edit', listingContoller.edit);

// UPDATE
router.put('/:id', upload.single("image"), listingContoller.update);

// DELETE
router.delete('/:id', listingContoller.delete);

module.exports = router;