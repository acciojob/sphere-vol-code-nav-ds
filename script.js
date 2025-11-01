function volume_sphere() {
  // Get input value
  const radiusInput = document.getElementById('radius').value;

  // Convert to number
  const radius = parseFloat(radiusInput);

  // Calculate volume if valid radius
  let volume;
  if (isNaN(radius) || radius < 0) {
    volume = NaN;
  } else {
    volume = (4 / 3) * Math.PI * Math.pow(radius, 3);
    volume = volume.toFixed(4); // Round to 4 decimal places
  }

  // Display the result
  document.getElementById('volume').value = volume;

  // Prevent form submission (page reload)
  return false;
}
