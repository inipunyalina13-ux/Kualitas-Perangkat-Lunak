import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

export default function WelcomePage() {
  return (
    <main className="flex items-center justify-center min-h-screen p-4 bg-background">
      <Card className="w-full max-w-md text-center shadow-2xl">
        <CardHeader className="items-center">
            <div className="p-4 mb-4 text-green-600 bg-green-100 rounded-full">
                <CheckCircle className="w-10 h-10" />
            </div>
          <CardTitle className="text-3xl font-headline">Welcome, Admin!</CardTitle>
          <CardDescription>You have successfully logged in.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild variant="outline">
            <Link href="/login">Logout</Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
