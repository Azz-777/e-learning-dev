const teams = [
  {
    id: "developers",
    name: "Developers",
    color: "#45D6E5",
    icon: "D",
    description: "Building and maintaining our core product infrastructure.",
    members: [
      { id: 1, name: "Alice Johnson", role: "Lead Engineer", avatar: "A", joined: "Jan 2020" },
      { id: 2, name: "Bob Smith", role: "Backend Developer", avatar: "B", joined: "Mar 2020" },
      { id: 3, name: "Charlie Kim", role: "Frontend Developer", avatar: "C", joined: "Jun 2021" },
      { id: 4, name: "Diana Prince", role: "DevOps Engineer", avatar: "D", joined: "Sep 2021" },
      { id: 5, name: "Ellie Moore", role: "Junior Developer", avatar: "E", joined: "Apr 2021" },
    ],
  },
  {
    id: "design",
    name: "Design",
    color: "#6C63FF",
    icon: "D",
    description: "Crafting beautiful and intuitive user experiences.",
    members: [
      { id: 1, name: "Fiona Clarke", role: "Lead Designer", avatar: "F", joined: "Feb 2020" },
      { id: 2, name: "George Park", role: "UI Designer", avatar: "G", joined: "Aug 2020" },
      { id: 3, name: "Hannah Lee", role: "UX Researcher", avatar: "H", joined: "Nov 2021" },
      { id: 4, name: "Jack Wilson", role: "Motion Designer", avatar: "J", joined: "Jan 2022" },
    ],
  },
  {
    id: "hr",
    name: "HR",
    color: "#FF7A59",
    icon: "H",
    description: "Supporting our people and growing our culture.",
    members: [
      { id: 1, name: "Jenny Adams", role: "HR Manager", avatar: "J", joined: "Mar 2019" },
      { id: 2, name: "Kevin Turner", role: "Recruiter", avatar: "K", joined: "Jul 2020" },
      { id: 3, name: "Laura Martin", role: "People Operations", avatar: "L", joined: "Oct 2021" },
    ],
  },
  {
    id: "marketing",
    name: "Marketing",
    color: "#F4B56A",
    icon: "M",
    description: "Growing brand awareness and driving customer acquisition.",
    members: [
      { id: 1, name: "Mike Davis", role: "Marketing Lead", avatar: "M", joined: "May 2020" },
      { id: 2, name: "Nina Patel", role: "Content Strategist", avatar: "N", joined: "Jan 2021" },
      { id: 3, name: "Oscar Hill", role: "SEO Specialist", avatar: "O", joined: "Apr 2021" },
      { id: 4, name: "Paula Zhang", role: "Social Media Manager", avatar: "P", joined: "Aug 2021" },
      { id: 5, name: "Quinn Foster", role: "Graphic Designer", avatar: "Q", joined: "Dec 2021" },
      { id: 6, name: "Robert Chen", role: "Campaign Manager", avatar: "R", joined: "Feb 2022" },
    ],
  },
];

export default function handler(req, res) {
  const teamsList = teams.map(({ id, name, color, icon, description, members }) => ({
    id,
    name,
    color,
    icon,
    description,
    memberCount: members.length,
    members,
  }));

  res.status(200).json(teamsList);
}
