/**
 * functionComposition.js
 * 
 * Activity 3: Demonstrates function composition in JavaScript.
 * Function composition is the process of combining two or more functions to produce a new function.
 * Composing functions f and g means that the output of g is passed as the input of f (f(g(x))).
 */

/**
 * Utility function to compose multiple functions from right to left.
 * It uses the reduceRight method, which perfectly aligns with the mathematical
 * definition of function composition: f(g(x)) means g runs first, then f.
 * 
 * @param {...Function} functions - The functions to compose.
 * @returns {Function} A new function that is the composition of the input functions.
 */
const compose = (...functions) => (initialValue) =>
  functions.reduceRight((accumulator, currentFunction) => currentFunction(accumulator), initialValue);


// ==========================================
// Exercise 1: processPeople
// ==========================================

/**
 * Filters an array of people to include only adults (age >= 18).
 * Pure function: Does not mutate the original array, returns a new filtered array.
 * 
 * @param {Array<{name: string, age: number}>} people - Array of person objects.
 * @returns {Array<{name: string, age: number}>} Filtered array of adults.
 */
const filterAdults = (people) => people.filter(person => person.age >= 18);

/**
 * Extracts names from an array of people.
 * Pure function: Does not mutate original array, returns a new array of strings.
 * 
 * @param {Array<{name: string, age: number}>} people - Array of person objects.
 * @returns {Array<string>} Array of names.
 */
const getNames = (people) => people.map(person => person.name);

/**
 * Sorts an array of names alphabetically.
 * Pure function: Uses toSorted() or spreads to a new array to avoid mutating the input array.
 * 
 * @param {Array<string>} names - Array of names.
 * @returns {Array<string>} A new sorted array of names.
 */
const sortByName = (names) => [...names].sort();

/**
 * Transforms an array of strings to uppercase.
 * Pure function: Returns a new array with uppercased strings.
 * 
 * @param {Array<string>} names - Array of names.
 * @returns {Array<string>} Array of uppercase names.
 */
const toUpperCase = (names) => names.map(name => name.toUpperCase());

/**
 * Composed function that processes an array of people:
 * 1. filters adults
 * 2. gets their names
 * 3. sorts the names alphabetically
 * 4. transforms them to uppercase
 */
const processPeople = compose(toUpperCase, sortByName, getNames, filterAdults);


// ==========================================
// Exercise 2: setupDevice
// ==========================================

/**
 * Turns on a device.
 * Pure function: Returns a new device object with isOn set to true, without mutating the original.
 * 
 * @param {Object} device - The device to turn on.
 * @returns {Object} A new device object that is turned on.
 */
const turnOn = (device) => ({ ...device, isOn: true });

/**
 * Creates a function that sets the volume of a device.
 * Pure function: Returns a new function that returns a new device object with updated volume.
 * 
 * @param {number} volume - The volume level to set.
 * @returns {function(Object): Object} A function taking a device and returning a new configured device.
 */
const setVolume = (volume) => (device) => ({ ...device, volume });

/**
 * Creates a function that sets the channel of a device.
 * Pure function: Returns a new function that returns a new device object with updated channel.
 * 
 * @param {number} channel - The channel number to set.
 * @returns {function(Object): Object} A function taking a device and returning a new configured device.
 */
const setChannel = (channel) => (device) => ({ ...device, channel });

/**
 * Composed function that sets up a device by:
 * 1. setting its channel to 7
 * 2. setting its volume to 50
 * 3. turning it on
 * Note: compose runs right-to-left, so turnOn is applied last if we read left-to-right in the arguments.
 * However, since turnOn doesn't take a primitive like channel/volume, we pass it as a function reference.
 * The order of execution will be setChannel(7) -> setVolume(50) -> turnOn.
 */
const setupDevice = compose(
  setChannel(7),
  setVolume(50),
  turnOn
);


// ==========================================
// Test Cases
// ==========================================

console.log("--- Exercise 1: processPeople ---");
const people = [
  { name: 'Jolie', age: 25 },
  { name: 'Janine', age: 17 },
  { name: 'Arthur', age: 30 },
  { name: 'Bela', age: 16 },
  { name: 'Charlot', age: 20 }
];

console.log(processPeople(people));
// Expected: ['ARTHUR', 'CHARLOT', 'JOLIE']


console.log("\n--- Exercise 2: setupDevice ---");
const device = {
  name: 'TV',
  isOn: false,
  volume: 0,
  channel: 1
};

const configuredDevice = setupDevice(device);
console.log("Configured Device:", configuredDevice);
// Expected: { name: 'TV', isOn: true, volume: 50, channel: 7 }

console.log("Original Device:", device);
// Expected to remain unchanged: { name: 'TV', isOn: false, volume: 0, channel: 1 }
