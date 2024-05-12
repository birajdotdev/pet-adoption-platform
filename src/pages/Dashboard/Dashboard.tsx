import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BookTextIcon,
  CircleHelp,
  CircleUserRound,
  LucideIcon,
  Mail,
  PawPrint,
} from "lucide-react";

interface CardType {
  title: string;
  icon: LucideIcon;
  value: string;
}

const cards: CardType[] = [
  {
    title: "Total Pets",
    icon: PawPrint,
    value: "5",
  },
  {
    title: "Total Users",
    icon: CircleUserRound,
    value: "10",
  },
  {
    title: "Total Enquiries",
    icon: CircleHelp,
    value: "15",
  },
  {
    title: "Total Visits",
    icon: BookTextIcon,
    value: "20",
  },
  {
    title: "Total Subscribers",
    icon: Mail,
    value: "25",
  },
];

const Dashboard = () => {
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
