import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { user } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function Badges() {
  const findImage = (id: string) =>
    PlaceHolderImages.find((img) => img.id === id);

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Badge Collection</CardTitle>
        <CardDescription>
          Showcasing your eco-friendly achievements.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {user.badges.length > 0 ? (
          <TooltipProvider>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
              {user.badges.map((badge) => {
                const img = findImage(badge.iconId);
                return (
                  <Tooltip key={badge.id}>
                    <TooltipTrigger asChild>
                      <div className="flex flex-col items-center gap-2 p-2 rounded-lg hover:bg-secondary transition-colors cursor-pointer">
                        {img && (
                          <Image
                            src={img.imageUrl}
                            alt={badge.name}
                            width={80}
                            height={80}
                            className="rounded-full border-4 border-accent"
                            data-ai-hint={img.imageHint}
                          />
                        )}
                        <p className="text-sm font-medium text-center truncate w-full">
                          {badge.name}
                        </p>
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{badge.description}</p>
                    </TooltipContent>
                  </Tooltip>
                );
              })}
            </div>
          </TooltipProvider>
        ) : (
          <p className="text-muted-foreground text-center py-8">
            You haven't earned any badges yet. Keep completing challenges!
          </p>
        )}
      </CardContent>
    </Card>
  );
}
