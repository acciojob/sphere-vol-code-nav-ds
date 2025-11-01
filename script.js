function volume_sphere() {
  // Get the radius value
  let radius = document.getElementById('radius').value;

  // Convert to number
  radius = parseFloat(radius);

  // Reference to output field
  const volumeField = document.getElementById('volume');

  // Validation
  if (isNaN(radius) || radius < 0) {
    volumeField.value = 'NaN';
  } else {
    // Calculate volume
    const volume = (4 / 3) * Math.PI * Math.pow(radius, 3);
    // Display rounded result
    volumeField.value = volume.toFixed(4);
  }

  // Prevent form submission (no page reload)
  return false;
}
