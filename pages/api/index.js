export default function handler(req, res) {
  const teamsStrength = [
    { name: "Marketing", value: 6, color: "#F4B56A" },
    { name: "HR", value: 3, color: "#FF7A59" },
    { name: "Developers", value: 5, color: "#45D6E5" },
    { name: "Design", value: 4, color: "#6C63FF" },
  ];

  const projectDeliveries = [
    { month: "Jan", completed: 3, inProgress: 2 },
    { month: "Feb", completed: 5, inProgress: 3 },
    { month: "Mar", completed: 4, inProgress: 4 },
    { month: "Apr", completed: 7, inProgress: 2 },
    { month: "May", completed: 6, inProgress: 5 },
    { month: "Jun", completed: 8, inProgress: 3 },
  ];

  res.status(200).json({
    teamsStrength,
    projectDeliveries,
  });
}
