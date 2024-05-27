import service from "@/appwrite/config";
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
    <div>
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
    </div>
  );
};

export default Dashboard;
