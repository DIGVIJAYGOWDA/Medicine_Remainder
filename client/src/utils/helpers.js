export const getStatusCounts = (medicines) => {
  const total = medicines.length;
  const taken = medicines.filter((item) => item.takenStatus === 'taken').length;
  const missed = medicines.filter((item) => item.takenStatus === 'missed').length;
  return { total, taken, missed };
};

export const getTodayMedicines = (medicines) => {
  const today = new Date().toDateString();
  return medicines.filter((medicine) => new Date(medicine.startDate).toDateString() === today || new Date(medicine.endDate).toDateString() === today);
};

export const filterMedicines = (medicines, query, filter) => {
  return medicines.filter((medicine) => {
    const matchesQuery = medicine.medicineName.toLowerCase().includes(query.toLowerCase());
    const matchesFilter =
      filter === 'all' ||
      (filter === 'taken' && medicine.takenStatus === 'taken') ||
      (filter === 'missed' && medicine.takenStatus === 'missed') ||
      (filter === 'upcoming' && medicine.takenStatus === 'pending');
    return matchesQuery && matchesFilter;
  });
};

export const buildReminderMessage = (medicine) => {
  return `${medicine.medicineName} reminder due at ${medicine.reminderTime}`;
};
