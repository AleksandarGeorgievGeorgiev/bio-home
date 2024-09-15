export function removeBackdrop() {
  const backdrops = document.querySelectorAll(".fixed.inset-0.z-40");
  backdrops.forEach((backdrop) => {
    backdrop.remove();
  });
}

export default {
  removeBackdrop,
};
