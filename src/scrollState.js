// Module-level singletons shared between the GSAP ScrollTrigger driver
// (App.jsx) and the Three.js scene (Canvas3D.jsx). Updating these refs is
// cheap because they never trigger React re-renders.
export const progressRef = { current: 0 };
export const featureFocusRef = { current: -1 };
