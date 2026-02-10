import {
  OrganizationProfile,
  OrganizationList,
  auth,
} from "@clerk/nextjs";
import { redirect } from "next/navigation";

export default async function OrganizationPage() {
  const { userId, orgId } = await auth();

  if (!userId) {
    redirect("/");
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <main className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-black dark:text-white mb-8">
          Organization Settings
        </h1>

        {orgId ? (
          <div className="space-y-8">
            <OrganizationProfile
              appearance={{
                elements: {
                  rootBox: "w-full",
                  card: "border border-zinc-200 dark:border-zinc-800 shadow-none",
                },
              }}
            />
          </div>
        ) : (
          <div className="space-y-8">
            <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6">
              <h2 className="text-lg font-semibold text-black dark:text-white mb-2">
                No Organization Selected
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 mb-6">
                Create or join an organization to collaborate with your team.
              </p>
              <OrganizationList
                hidePersonal={false}
                afterCreateOrganizationUrl="/"
                afterSelectOrganizationUrl="/"
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
