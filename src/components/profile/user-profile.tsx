import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { user } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Award, Medal } from "lucide-react";
import Image from "next/image";

export default function UserProfile() {
  const findImage = (id: string) =>
    PlaceHolderImages.find((img) => img.id === id);
    
  const userAvatar = findImage(user.avatarId);

  return (
    <Card>
      <CardHeader className="items-center text-center">
        <Avatar className="w-24 h-24 mb-4 border-4 border-primary">
          {userAvatar && <Image src={userAvatar.imageUrl} alt={user.name} width={96} height={96} data-ai-hint={userAvatar.imageHint}/>}
          <AvatarFallback className="text-3xl">
            {user.name.charAt(0)}
          </AvatarFallback>
        </Avatar>
        <CardTitle>{user.name}</CardTitle>
        <CardDescription>{user.email}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between p-3 rounded-lg bg-secondary">
          <div className="flex items-center gap-3">
            <Award className="text-primary" />
            <span className="font-medium">Total Points</span>
          </div>
          <span className="font-bold text-lg text-primary">{user.points}</span>
        </div>
        <div className="flex items-center justify-between p-3 rounded-lg bg-secondary">
          <div className="flex items-center gap-3">
            <Medal className="text-primary" />
            <span className="font-medium">Badges Earned</span>
          </div>
          <span className="font-bold text-lg text-primary">
            {user.badges.length}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
