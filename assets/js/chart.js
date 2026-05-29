// Line Chart - Sales Analytics
const lineCtx = document.getElementById("LineChart").getContext("2d");
new Chart(lineCtx, {
  type: "line",
  data: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Sales",
        data: [12000, 19000, 15000, 25000, 22000, 30000],
        borderColor: "#1a7a5e",
        backgroundColor: "rgba(26,122,94,0.1)",
        tension: 0.4,
        fill: true,
      },
    ],
  },
});

// Bar Chart - Returns
const barCtx = document.getElementById("BarChart").getContext("2d");
new Chart(barCtx, {
  type: "bar",
  data: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Returns",
        data: [300, 450, 200, 500, 350, 400],
        backgroundColor: "rgba(26,122,94,0.7)",
      },
    ],
  },
});
