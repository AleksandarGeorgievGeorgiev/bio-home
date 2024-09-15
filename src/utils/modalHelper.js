export function removeBackdrop() {
  const backdrop = document.querySelector(".fixed.inset-0.z-40");
  if (backdrop) {
    backdrop.remove();
  }
}

export default {
  removeBackdrop,
};
