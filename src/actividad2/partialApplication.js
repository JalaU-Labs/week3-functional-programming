/**
 * partialApplication.js
 * 
 * Activity 2: Demonstrates partial application in JavaScript.
 * Partial application refers to the process of fixing a number of arguments to a function,
 * producing another function of smaller arity.
 */

// ==========================================
// Exercise 1: calculateVolume
// ==========================================

/**
 * General function to calculate the volume of a rectangular prism.
 * 
 * @param {number} length - The length of the prism.
 * @param {number} width - The width of the prism.
 * @param {number} height - The height of the prism.
 * @returns {number} The calculated volume.
 */
const calculateVolume = (length, width, height) => length * width * height;

/**
 * A partially applied version of calculateVolume with fixed length and width.
 * This is created by wrapping the original function and pre-filling the first two arguments.
 * 
 * @param {number} length - The fixed length.
 * @param {number} width - The fixed width.
 * @returns {function(number): number} A new function that takes only the height.
 */
const calculateVolumeWithFixedLengthAndWidth = (length, width) => 
  /**
   * @param {number} height - The variable height.
   * @returns {number} The calculated volume with fixed length and width.
   */
  (height) => calculateVolume(length, width, height);


// ==========================================
// Exercise 2: Activity Planner for Kids
// ==========================================

/**
 * General function to plan a kids' activity.
 * 
 * @param {string} activityName - The name of the activity.
 * @param {number} duration - The duration of the activity in minutes.
 * @param {number} numberOfKids - The number of kids participating.
 * @returns {string} A string describing the planned activity.
 */
const planActivity = (activityName, duration, numberOfKids) => 
  `Activity: ${activityName}, Duration: ${duration}min, Kids: ${numberOfKids}`;

/**
 * A partially applied function for planning a painting activity with a fixed duration of 30 minutes.
 * 
 * @param {number} numberOfKids - The variable number of kids.
 * @returns {string} The formatted string describing the painting activity.
 */
const planPainting = (numberOfKids) => planActivity('painting', 30, numberOfKids);

/**
 * A partially applied function for planning a story time activity with a fixed duration of 20 minutes.
 * 
 * @param {number} numberOfKids - The variable number of kids.
 * @returns {string} The formatted string describing the story time activity.
 */
const planStoryTime = (numberOfKids) => planActivity('story time', 20, numberOfKids);


// ==========================================
// Test Cases
// ==========================================

console.log("--- Exercise 1: calculateVolume with Partial Application ---");
const volumeWithFixed = calculateVolumeWithFixedLengthAndWidth(4, 3);
console.log(volumeWithFixed(5));   // Expected: 60
console.log(volumeWithFixed(10));  // Expected: 120
console.log(volumeWithFixed(15));  // Expected: 180

console.log("\n--- Exercise 2: Activity Planner for Kids ---");
console.log(planPainting(5));      // Expected: Activity: painting, Duration: 30min, Kids: 5
console.log(planStoryTime(10));    // Expected: Activity: story time, Duration: 20min, Kids: 10
