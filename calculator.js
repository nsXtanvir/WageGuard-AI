
/*
  WageGuard AI
  Illustrative overtime pay-gap calculator.

  Assumption:
  Monthly ordinary working hours = 208.
  Overtime multiplier is editable by the user.

  This is not an official legal wage determination.
*/

function calculateWageGap(data) {

  const basic = Number(data.basic);
  const expectedHours = Number(data.expectedHours);
  const paidHours = Number(data.paidHours);
  const paidAmount = Number(data.paidAmount);
  const multiplier = Number(data.multiplier);

  // Validate all inputs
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
      valid: false,
      status: "Invalid information",
      expectedOTPay: 0,
      paidAmount: 0,
      gap: 0,
      expectedHours: 0,
      paidHours: 0,
      hourDifference: 0,
      message: "Please enter valid salary and overtime information."
    };
  }

  // Illustrative assumption: 208 ordinary working hours per month
  const monthlyWorkingHours = 208;

  // Calculate ordinary hourly rate
  const hourlyRate = basic / monthlyWorkingHours;

  // Calculate expected overtime payment
  const expectedOTPay =
    hourlyRate * expectedHours * multiplier;

  // Calculate possible pay difference
  const gap = expectedOTPay - paidAmount;

  // Compare worker-recorded hours with payslip hours
  const hourDifference = expectedHours - paidHours;

  // Round displayed money values to two decimal places
  const roundedExpectedPay = Number(expectedOTPay.toFixed(2));
  const roundedGap = Number(gap.toFixed(2));

  let status;
  let message;

  if (hourDifference > 0.01 || gap > 1) {

    status = "Possible difference found";

    message =
      "Your records and payslip may show different overtime " +
      "hours or payments. Review your attendance record, " +
      "overtime records and payslip before drawing a conclusion.";

  } else {

    status = "No clear difference detected";

    message =
      "The figures entered show no clear overtime payment " +
      "shortfall under this estimate. This does not guarantee " +
      "that your full salary or payslip is correct.";
  }

  return {
    valid: true,

    status: status,

    expectedOTPay: roundedExpectedPay,

    paidAmount: Number(paidAmount.toFixed(2)),

    gap: roundedGap,

    expectedHours: expectedHours,

    paidHours: paidHours,

    hourDifference: Number(hourDifference.toFixed(2)),

    hourlyRate: Number(hourlyRate.toFixed(2)),

    message: message
  };
}
