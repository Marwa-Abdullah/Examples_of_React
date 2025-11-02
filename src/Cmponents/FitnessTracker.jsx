// components/FitnessTracker.js
import React, { useState, useEffect } from 'react';

const FitnessTracker = () => {
  const [activityType, setActivityType] = useState('walking');
  const [time, setTime] = useState('');
  const [steps, setSteps] = useState('');
  const [activities, setActivities] = useState([]);
  const [dailyGoal, setDailyGoal] = useState(10000);

  const addActivity = () => {
    const activityTime = parseFloat(time);
    const activitySteps = parseInt(steps);
    
    if (isNaN(activityTime) || activityTime <= 0 || isNaN(activitySteps) || activitySteps <= 0) {
      alert('Please enter valid activity data');
      return;
    }

    const newActivity = {
      id: Date.now(),
      type: activityType,
      time: activityTime,
      steps: activitySteps,
      date: new Date().toLocaleString()
    };

    setActivities([...activities, newActivity]);
    setTime('');
    setSteps('');
  };

  const totalSteps = activities.reduce((sum, activity) => sum + activity.steps, 0);
  const goalReached = totalSteps >= dailyGoal;

 
  useEffect(() => {
    if (goalReached && totalSteps > 0) {
      alert(`Congratulations! You've reached your daily goal of ${dailyGoal} steps!`);
    }
  }, [totalSteps, goalReached, dailyGoal]);

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-6">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Fitness Tracker Application</h1>
      
      <div className="bg-blue-50 p-6 rounded-lg mb-8">
        <h2 className="text-xl font-semibold text-blue-700 mb-4">Add Physical Activity</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <select
            value={activityType}
            onChange={(e) => setActivityType(e.target.value)}
            className="p-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="walking">Walking</option>
            <option value="running">Running</option>
            <option value="cycling">Cycling</option>
            <option value="swimming">Swimming</option>
            <option value="other">Other Activity</option>
          </select>
          <input
            type="number"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            placeholder="Time (minutes)"
            className="p-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="number"
            value={steps}
            onChange={(e) => setSteps(e.target.value)}
            placeholder="Number of Steps"
            className="p-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={addActivity}
            className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Add Activity
          </button>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Daily Activity Summary</h2>
        <div className="bg-gradient-to-r from-green-400 to-blue-500 text-white p-6 rounded-lg">
          <div className="flex justify-between items-center mb-4">
            <div>
              <p className="text-lg">Total Steps Today</p>
              <p className="text-3xl font-bold">{totalSteps}</p>
            </div>
            <div className="text-right">
              <p className="text-lg">Daily Goal</p>
              <p className="text-3xl font-bold">{dailyGoal}</p>
            </div>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
            <div 
              className={`h-4 rounded-full ${
                goalReached ? 'bg-yellow-400' : 'bg-green-400'
              }`}
              style={{ width: `${Math.min((totalSteps / dailyGoal) * 100, 100)}%` }}
            ></div>
          </div>
          
          <div className="flex justify-between text-sm">
            <span>0</span>
            <span>{Math.round((totalSteps / dailyGoal) * 100)}%</span>
            <span>{dailyGoal}</span>
          </div>
          
          {goalReached && (
            <div className="mt-4 p-3 bg-yellow-400 text-yellow-900 rounded-lg text-center font-bold">
              🎉 Congratulations! You've reached your daily goal!
            </div>
          )}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Activities List</h2>
        
        {activities.length === 0 ? (
          <p className="text-center text-gray-500 py-4">No activities logged yet</p>
        ) : (
          <div className="bg-gray-50 rounded-lg p-4 max-h-80 overflow-y-auto">
            {activities.map(activity => (
              <div
                key={activity.id}
                className="flex justify-between items-center p-3 mb-2 bg-white rounded-lg shadow-sm"
              >
                <div>
                  <h3 className="font-semibold text-gray-800 capitalize">{activity.type}</h3>
                  <p className="text-sm text-gray-500">{activity.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">{activity.steps} steps</p>
                  <p className="text-sm text-gray-500">{activity.time} minutes</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FitnessTracker;