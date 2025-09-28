import DataSources from "@/components/profile/data-sources";
import PersonalizationTool from "@/components/profile/personalization-tool";
import UserProfile from "@/components/profile/user-profile";

export default function ProfilePage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>
        <p className="text-muted-foreground">
          View your stats and customize your app experience.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <UserProfile />
        </div>
        <div className="lg:col-span-2">
          <PersonalizationTool />
        </div>
      </div>
      <DataSources />
    </div>
  );
}
