import { SignedIn, SignedOut } from "@clerk/nextjs";
import { auth, currentUser } from "@clerk/nextjs/server";

export default async function Home() {
  const { orgId, orgSlug } = await auth();
  const user = await currentUser();

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <main className="max-w-4xl mx-auto px-6 py-20">
        <SignedOut>
          <section className="text-center space-y-8">
            <h1 className="text-5xl font-bold tracking-tight text-black dark:text-white">
              Welcome to Tenant
            </h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              A multi-tenant platform for teams and organizations.
              Sign in to get started.
            </p>
            <div className="pt-4">
              <div className="inline-block border border-zinc-200 dark:border-zinc-800 rounded-lg px-8 py-4">
                <p className="text-sm text-zinc-500 dark:text-zinc-500">
                  Click <span className="font-medium text-black dark:text-white">Sign up</span> to create your account
                </p>
              </div>
            </div>
          </section>
        </SignedOut>

        <SignedIn>
          <section className="space-y-12">
            <div className="space-y-4">
              <p className="text-zinc-600 dark:text-zinc-400">
                Welcome back, {user?.firstName || "User"}
              </p>
              <h1 className="text-4xl font-bold tracking-tight text-black dark:text-white">
                {orgId ? (
                  <>
                    <span className="text-zinc-400 dark:text-zinc-600 font-normal text-2xl block mb-2">
                      Organization
                    </span>
                    {orgSlug || "Your Organization"}
                  </>
                ) : (
                  "Personal Workspace"
                )}
              </h1>
            </div>

            {!orgId && (
              <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 bg-zinc-50 dark:bg-zinc-900">
                <h3 className="font-semibold text-black dark:text-white mb-2">
                  Get started with Organizations
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4">
                  Create an organization to invite team members and collaborate together.
                  Use the organization switcher in the header to create one.
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 space-y-2">
                <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-500 uppercase tracking-wide">
                  Projects
                </h3>
                <p className="text-3xl font-bold text-black dark:text-white">
                  {orgId ? "8" : "3"}
                </p>
              </div>
              <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 space-y-2">
                <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-500 uppercase tracking-wide">
                  {orgId ? "Members" : "Tasks"}
                </h3>
                <p className="text-3xl font-bold text-black dark:text-white">
                  {orgId ? "12" : "24"}
                </p>
              </div>
              <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 space-y-2">
                <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-500 uppercase tracking-wide">
                  {orgId ? "Active" : "Completed"}
                </h3>
                <p className="text-3xl font-bold text-black dark:text-white">
                  {orgId ? "5" : "89%"}
                </p>
              </div>
            </div>

            <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6">
              <h2 className="text-lg font-semibold text-black dark:text-white mb-4">
                Recent Activity
              </h2>
              <div className="space-y-4">
                {orgId ? (
                  [
                    { action: "New member joined", time: "1 hour ago" },
                    { action: "Project created: Marketing Q1", time: "3 hours ago" },
                    { action: "Settings updated", time: "1 day ago" },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-center py-3 border-b border-zinc-100 dark:border-zinc-900 last:border-0"
                    >
                      <span className="text-black dark:text-white">{item.action}</span>
                      <span className="text-sm text-zinc-500">{item.time}</span>
                    </div>
                  ))
                ) : (
                  [
                    { action: "Created new project", time: "2 hours ago" },
                    { action: "Completed task review", time: "5 hours ago" },
                    { action: "Updated settings", time: "1 day ago" },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-center py-3 border-b border-zinc-100 dark:border-zinc-900 last:border-0"
                    >
                      <span className="text-black dark:text-white">{item.action}</span>
                      <span className="text-sm text-zinc-500">{item.time}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>
        </SignedIn>
      </main>
    </div>
  );
}
