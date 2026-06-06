import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from "recharts";

function ExpenseChart({ expenses }) {

  // ✅ STEP 1: Group by category
  const categoryMap = {};

  expenses.forEach((exp) => {
    const cat = exp.category || "General";

    if (categoryMap[cat]) {
      categoryMap[cat] += Number(exp.amount);
    } else {
      categoryMap[cat] = Number(exp.amount);
    }
  });

  // ✅ STEP 2: Convert to chart format
  const data = Object.keys(categoryMap).map((key) => ({
    name: key,
    value: categoryMap[key]
  }));

  // Colors for categories
  const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#ff6b6b"];

  return (
    <div>
      <h3>Category Wise Expenses</h3>

      <PieChart width={350} height={300}>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          outerRadius={120}
          label
        >
          {data.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={COLORS[index % COLORS.length]}
            />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}

export default ExpenseChart;