import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface FeatureCardProps {
  title: string;
  description: string;
  href: string;
  color: string;
  symbol: string;
}

export function FeatureCard({ title, description, href, color, symbol }: FeatureCardProps) {
  return (
    <Card className="bg-slate-800/50 border-slate-600 hover:bg-slate-800/70 transition-all duration-300 group">
      <CardHeader className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="text-4xl">{symbol}</div>
          <div className={`w-3 h-3 rounded-full ${color.replace('text-', 'bg-')}`}></div>
        </div>
        <div>
          <CardTitle className={`text-xl ${color} group-hover:text-opacity-80 transition-colors`}>
            {title}
          </CardTitle>
          <CardDescription className="text-slate-400 mt-2 leading-relaxed">
            {description}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <Button
          asChild
          className="w-full bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-600 hover:to-slate-500 border-none"
        >
          <Link href={href}>
            Explore Tool →
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}