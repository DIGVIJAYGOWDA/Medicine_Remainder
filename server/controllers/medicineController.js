const Medicine = require('../models/Medicine');

exports.getMedicines = async (req, res, next) => {
  try {
    const medicines = await Medicine.find({ userId: req.user._id }).sort({ startDate: 1 });
    res.json(medicines);
  } catch (error) {
    next(error);
  }
};

exports.addMedicine = async (req, res, next) => {
  try {
    const { medicineName, dosage, frequency, reminderTime, startDate, endDate, notes } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : '';

    const medicine = await Medicine.create({
      userId: req.user._id,
      medicineName,
      dosage,
      frequency,
      reminderTime,
      startDate,
      endDate,
      notes,
      imageUrl,
    });

    res.status(201).json(medicine);
  } catch (error) {
    next(error);
  }
};

exports.updateMedicine = async (req, res, next) => {
  try {
    const medicine = await Medicine.findOne({ _id: req.params.id, userId: req.user._id });
    if (!medicine) {
      res.status(404);
      throw new Error('Medicine not found');
    }

    const updateData = {
      medicineName: req.body.medicineName,
      dosage: req.body.dosage,
      frequency: req.body.frequency,
      reminderTime: req.body.reminderTime,
      startDate: req.body.startDate,
      endDate: req.body.endDate,
      notes: req.body.notes,
    };

    if (req.file) {
      updateData.imageUrl = `/uploads/${req.file.filename}`;
    }

    const updatedMedicine = await Medicine.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    res.json(updatedMedicine);
  } catch (error) {
    next(error);
  }
};

exports.deleteMedicine = async (req, res, next) => {
  try {
    const medicine = await Medicine.findOne({ _id: req.params.id, userId: req.user._id });
    if (!medicine) {
      res.status(404);
      throw new Error('Medicine not found');
    }

    await medicine.deleteOne();
    res.json({ message: 'Medicine deleted successfully' });
  } catch (error) {
    next(error);
  }
};

exports.markTaken = async (req, res, next) => {
  try {
    const { takenStatus } = req.body;
    const validStatus = ['taken', 'missed'];
    if (!validStatus.includes(takenStatus)) {
      res.status(400);
      throw new Error('Invalid status');
    }

    const medicine = await Medicine.findOne({ _id: req.params.id, userId: req.user._id });
    if (!medicine) {
      res.status(404);
      throw new Error('Medicine not found');
    }

    medicine.takenStatus = takenStatus;
    medicine.logs.push({ status: takenStatus, date: new Date() });
    await medicine.save();

    res.json(medicine);
  } catch (error) {
    next(error);
  }
};
