/**
 * currying.js
 * 
 * Activity 1: Demonstrates currying in JavaScript.
 * Currying is the technique of translating the evaluation of a function that takes multiple arguments
 * into evaluating a sequence of functions, each with a single argument.
 */

/**
 * Exercise 1: curriedVolume
 * Calculates the volume of a rectangular prism.
 * This function uses currying to accept one argument at a time.
 * 
 * @param {number} length - The length of the prism.
 * @returns {function(number): function(number): number} A function that takes width and returns another function that takes height.
 */
const curriedVolume = length => 
  /**
   * @param {number} width - The width of the prism.
   * @returns {function(number): number} A function that takes height.
   */
  width => 
    /**
     * @param {number} height - The height of the prism.
     * @returns {number} The calculated volume.
     */
    height => length * width * height;


/**
 * Exercise 2: animalSound
 * Generates phrases describing animal sounds.
 * This function uses currying to accept the animal name first, then its sound.
 * 
 * @param {string} animal - The name of the animal.
 * @returns {function(string): string} A function that takes the animal's sound.
 */
const animalSound = animal => 
  /**
   * @param {string} sound - The sound the animal makes.
   * @returns {string} The descriptive phrase.
   */
  sound => `The ${animal} says ${sound}!`;


/**
 * Exercise 3: sportAction
 * Generates phrases describing what a player does in a sport.
 * This function uses currying to accept sport, action, and player sequentially.
 * 
 * @param {string} sport - The name of the sport.
 * @returns {function(string): function(string): string} A function that takes the action.
 */
const sportAction = sport => 
  /**
   * @param {string} action - The action performed in the sport.
   * @returns {function(string): string} A function that takes the player's name.
   */
  action => 
    /**
     * @param {string} player - The name of the player.
     * @returns {string} The descriptive phrase.
     */
    player => `${player} ${action} in ${sport}`;

// ==========================================
// Test Cases
// ==========================================

console.log("--- Exercise 1: curriedVolume ---");
console.log(curriedVolume(3)(4)(5));   // Expected: 60
console.log(curriedVolume(6)(7)(8));   // Expected: 336
console.log(curriedVolume(1)(2)(3));   // Expected: 6

console.log("\n--- Exercise 2: animalSound ---");
console.log(animalSound("duck")("quack"));    // Expected: "The duck says quack!"
console.log(animalSound("sheep")("baa"));     // Expected: "The sheep says baa!"
console.log(animalSound("lion")("roar"));     // Expected: "The lion says roar!"

console.log("\n--- Exercise 3: sportAction ---");
console.log(sportAction("soccer")("scores")("Messi"));      // Expected: "Messi scores in soccer"
console.log(sportAction("basketball")("dunks")("Jordan"));  // Expected: "Jordan dunks in basketball"
console.log(sportAction("tennis")("serves")("Federer"));    // Expected: "Federer serves in tennis"
