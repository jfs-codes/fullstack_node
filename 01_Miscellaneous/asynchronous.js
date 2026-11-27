// JavaScript is single-threaded, everything runs on a main thread

// potentially blocking operations
// datasbase calls, network, filesystem, hardware, user input

// Solution 1: Callback function

new Promise((resolve, reject) => {
  setTimeout(() => {
    try {
      throw "Oops";
      resolve("Everything went well");
    } catch {
      reject("Something went wrong");
    }
  }, 4000);
})
  .then((data) => console.log(data))
  .catch((errorMessage) => console.log(errorMessage));

function myPromise() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        throw new Error("Something Bad");
        resolve("Something Good");
      } catch (error) {
        reject(error);
      }
    });
  });
}

myPromise()
  .then((successMessage) => console.log(successMessage))
  .catch((errorMessage) => console.log(errorMessage));

function myFetch() {
    return new Promise();
}
