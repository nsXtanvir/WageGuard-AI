
function calculateWageGap(data) {
  const basic = Number(data.basic);
  const expectedHours = Number(data.expectedHours);
  const paidHours = Number(data.paidHours);
  const paidAmount = Number(data.paidAmount);
  const multiplier = Number(data.multiplier);

  const values = [
    basic,
    expectedHours,
    paidHours,
    paidAmount,
    multiplier
  ];

  if (
    values.some(v => !Number.isFinite(v)) ||
    basic <= 0 ||
    expectedHours < 0 ||
    paidHours < 0 ||
    paidAmount < 0 ||
    multiplier <= 0
  ) {
    return {
      valid: false,
      message: "Invalid salary or overtime information."
    };
  }

  // Demonstration assumption, not a universal legal rule.
  const monthlyWorkingHours = 208;
  const hourlyRate = basic / monthlyWorkingHours;

  const expectedOTPay =
    hourlyRate * expectedHours * multiplier;

  const gap = expectedOTPay - paidAmount;
  const hourDifference = expectedHours - paidHours;

  return {
    valid: true,
    status:
      gap > 1 || hourDifference > 0.01
        ? "Possible difference found"
        : "No clear difference detected",

    expectedOTPay: Number(expectedOTPay.toFixed(2)),
    paidAmount: Number(paidAmount.toFixed(2)),
    gap: Number(gap.toFixed(2)),
    expectedHours,
    paidHours,
    hourDifference: Number(hourDifference.toFixed(2)),
    hourlyRate: Number(hourlyRate.toFixed(2))
  };
}
