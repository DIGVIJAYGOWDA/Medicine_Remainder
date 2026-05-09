const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const authMiddleware = require('../middleware/auth');
const {
  getMedicines,
  addMedicine,
  updateMedicine,
  deleteMedicine,
  markTaken,
} = require('../controllers/medicineController');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: function (req, file, cb) {
    const fileName = `${Date.now()}-${file.originalname.replace(/\s+/g, '-')}`;
    cb(null, fileName);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 },
});

router.use(authMiddleware);
router.get('/', getMedicines);
router.post('/', upload.single('image'), addMedicine);
router.put('/:id', upload.single('image'), updateMedicine);
router.delete('/:id', deleteMedicine);
router.patch('/:id/taken', markTaken);

module.exports = router;
