const DEMO_USERNAME = "student@example.edu";
const DEMO_PASSWORD = "demo123456";

export function login(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const normalizedUser = username.trim().toLowerCase();
      if (
        normalizedUser === DEMO_USERNAME.toLowerCase() &&
        password === DEMO_PASSWORD
      ) {
        resolve({ username: normalizedUser });
      } else {
        reject(new Error("Invalid credentials"));
      }
    }, 500);
  });
}