
function calculateWageGap(data) {
  const basic = Number(data.basic);
  const expectedHours = Number(data.expectedHours);
  const paidHours = Number(data.paidHours);
  const paidAmount = Number(data.paidAmount);
  const multiplier = Number(data.multiplier);

  // Check that all inputs are valid
  if (
    !Number.isFinite(basic) ||
    !Number.isFinite(expectedHours) ||
    !Number.isFinite(paidHours) ||
    !Number.isFinite(paidAmount) ||
    !Number.isFinite(multiplier) ||
    basic <= 0 ||
    expectedHours < 0 ||
    paidHours < 0 ||
    paidAmount < 0 ||
    multiplier <= 0
  ) {
    return {
      status: "Invalid information",
      expectedOTPay: 0,
      gap: 0,
      message: "Please enter valid salary and overtime information."
    };
  }

  // Demo assumption: 208 standard working hours per month.
  // This is a placeholder, NOT a verified Bangladesh wage rule.
  const hourlyRate = basic / 208;

  const expectedOTPay =
    hourlyRate * expectedHours * multiplier;

  const gap = expectedOTPay - paidAmount;
  const hourDifference = expectedHours - paidHours;

  let status;
  let message;

  if (hourDifference > 0 || gap > 1) {
    status = "Difference found";
    message =
      "Your records show a possible difference. " +
      "Please check your attendance and overtime records.";
  } else {
    status = "No difference detected";
    message =
      "The entered information shows no clear difference. " +
      "This does not guarantee that the full salary is correct.";
  }

  return {
    status: status,
    expectedOTPay: Number(expectedOTPay.toFixed(2)),
    gap: Number(gap.toFixed(2)),
    message: message,
    hourDifference: hourDifference
  };
}

