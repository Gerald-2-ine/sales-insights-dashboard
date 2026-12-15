export type SalesRecord = { month: string; revenue: number; orders: number; customers: number; category: string };
export const YEARS = [2024, 2023, 2022] as const;
// Synthetic demonstration data. Replace with a properly licensed Kaggle CSV/API dataset for real analysis.
const base: Record<number, number[]> = {
  2024: [42000, 46500, 51000, 48800, 57500, 61200, 59800, 65400, 68200, 73500, 79200, 86500],
  2023: [35000, 38200, 41000, 39800, 45200, 47800, 46500, 51200, 54800, 59000, 62500, 70100],
  2022: [27000, 29500, 31800, 30200, 35500, 37200, 36100, 39800, 42500, 46300, 49800, 55200],
};
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const salesData: Record<number, SalesRecord[]> = Object.fromEntries(YEARS.map((year) => [year, base[year].map((revenue, i) => ({ month: months[i], revenue, orders: Math.round(revenue / (year === 2024 ? 145 : year === 2023 ? 138 : 130)), customers: Math.round(revenue / 210), category: ["Electronics", "Home", "Fashion"][i % 3] }))]));
export const formatCurrency = (value: number) => new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(value);
