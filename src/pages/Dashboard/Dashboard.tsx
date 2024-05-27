import service from "@/appwrite/config";
import TotalCountChart from "@/components/Charts/TotalCountChart";
import Loader from "@/components/Loader/Loader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import {
  BookTextIcon,
  CircleHelp,
  CircleUserRound,
  Dog,
  LucideIcon,
  Mail,
  MessageSquareText,
  PawPrint,
} from "lucide-react";

interface CardType {
  title: string;
  icon: LucideIcon;
  value: string;
}

const Dashboard = () => {
  const { data: count, isLoading } = useQuery({
    queryKey: ["count"],
    queryFn: async () => await service.getAllCounts(),
    refetchOnMount: true,
  });

  const countData = [
    { title: "Total Pets", value: count?.pets || 0 },
    { title: "Total Users", value: count?.users || 0 },
    { title: "Total Enquiries", value: count?.petEnquiries || 0 },
    { title: "Total Visits", value: count?.visitors || 0 },
    { title: "Total Subscribers", value: count?.subscribers || 0 },
    { title: "Total Donated Pets", value: count?.donatedPets || 0 },
    { title: "Total Messages", value: count?.contacts || 0 },
  ];

  const cards: CardType[] = [
    {
      title: "Total Pets",
      icon: PawPrint,
      value: count?.pets,
    },
    {
      title: "Total Users",
      icon: CircleUserRound,
      value: count?.users,
    },
    {
      title: "Total Enquiries",
      icon: CircleHelp,
      value: count?.petEnquiries,
    },
    {
      title: "Total Visits",
      icon: BookTextIcon,
      value: count?.visitors,
    },
    {
      title: "Total Subscribers",
      icon: Mail,
      value: count?.subscribers,
    },
    {
      title: "Total Donated Pets",
      icon: Dog,
      value: count?.donatedPets,
    },
    {
      title: "Total Messages",
      icon: MessageSquareText,
      value: count?.contacts,
    },
  ];

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="w-full h-full px-20 py-16 overflow-y-auto">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {cards.map((item, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {item.title}
              </CardTitle>
              <item.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{item.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-6 bg-white rounded-lg shadow-md border p-4">
        <TotalCountChart countData={countData} />
      </div>
    </div>
  );
};

export default Dashboard;
