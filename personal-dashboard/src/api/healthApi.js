const mockHealthData = {
  steps: 9876,
  workouts: 4,
  sleepData: [
    { name: 'Mon', hours: 7.2 },
    { name: 'Tue', hours: 6.8 },
    { name: 'Wed', hours: 8.1 },
    { name: 'Thu', hours: 7.5 },
    { name: 'Fri', hours: 6.5 },
    { name: 'Sat', hours: 9.3 },
    { name: 'Sun', hours: 8.8 },
  ],
};

export const fetchHealthData = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockHealthData);
    }, 1000); // Simulate network delay
  });
};
