import { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import TopSection from "@/components/dashboard/TopSection";
import BottomSection from "@/components/dashboard/BottomSection";

export default function Home({ mode, setMode, teamsStrength, projectDeliveries }) {
  const [dataFromEffect, setDataFromEffect] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        const res = await fetch("/api");
        const data = await res.json();
        setDataFromEffect(data);
      } catch (err) {
        console.error("Failed to fetch dashboard data:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  return (
    <Layout mode={mode} setMode={setMode}>
      <TopSection teamsStrength={teamsStrength} projectDeliveries={projectDeliveries} />
      <BottomSection />
    </Layout>
  );
}

export async function getStaticProps() {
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

  return {
    props: {
      teamsStrength,
      projectDeliveries,
    },
  };
}
