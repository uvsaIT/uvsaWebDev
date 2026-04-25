import Link from "next/link";

// WE MAY BE ABLE TO SAFELY DELETE THIS PAGE AS I DON'T THINK IT'S IN USE
// THERE IS ANOTHER CAMP PAGE UNDER /EVENTS/PROJECT-LEAD

// Temporary placeholder route for Project LEAD.
// This page is intentionally not linked in the UVSA top navigation tabs yet.
// Replace with the fully designed/developed Camp page before broad deployment.

export default function ProjectLeadPage() {
  return (
    <main className="min-h-[70vh] bg-orange-50 px-6 py-20">
      <section className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <h1 className="font-['Bona_Nova_SC'] text-5xl font-bold text-lime-700">
          Project LEAD
        </h1>

        <p className="mt-6 font-['Bona_Nova'] text-2xl text-slate-600">
          Coming Soon
        </p>

        <p className="mt-4 max-w-2xl font-['Bona_Nova'] text-xl text-zinc-900">
          This page is currently being designed and developed. Please check back
          soon for updates.
        </p>

        <Link
          href="/about/teams"
          className="mt-10 inline-flex items-center justify-center rounded-md border-2 border-pink-500 px-5 py-2 font-['Bona_Nova'] text-lg font-semibold text-pink-500 transition-colors hover:bg-pink-50"
        >
          Back to Teams
        </Link>
      </section>
    </main>
  );
}
