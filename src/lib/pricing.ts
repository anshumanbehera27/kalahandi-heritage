const INR_FORMATTER = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const INR_FORMATTER_DECIMAL = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

export const paiseToRupees = (paise: number): number => paise / 100;

export const rupeesToPaise = (rupees: number): number =>
  Math.round(rupees * 100);

export const formatPaise = (paise: number): string => {
  const rupees = paiseToRupees(paise);
  return Number.isInteger(rupees)
    ? INR_FORMATTER.format(rupees)
    : INR_FORMATTER_DECIMAL.format(rupees);
};

export const lineTotalPaise = (
  unitPricePaise: number,
  quantity: number,
): number => unitPricePaise * quantity;

export const sumPaise = (values: number[]): number =>
  values.reduce((a, b) => a + b, 0);
