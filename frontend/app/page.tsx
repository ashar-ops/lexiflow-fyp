async function getData() {
  try {
    const res = await fetch("http://localhost:3001/", { cache: "no-store" });

    if (!res.ok) {
      throw new Error("Failed to fetch data from API");
    }

    return res.json();
  } catch (error) {
    console.error(error);
    return { error: (error as Error)?.message ?? "Unknown error" };
  }
}

export default async function Home() {
  const data = await getData();

  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <h1 className="text-4xl font-bold mb-8">LexiFlow</h1>
      <p className="mb-4">This is the Next.js frontend (Client).</p>
      <div className="bg-gray-800 p-6 rounded-lg w-full max-w-2xl">
        <h2 className="text-xl font-semibold mb-2">
          Data from Nest.js API (Server):
        </h2>
        <pre className="text-sm text-green-300">
          {JSON.stringify(data, null, 2)}
        </pre>
      </div>
      <p className="mt-4 text-gray-400">
        The `users` array above comes directly from your PostgreSQL database!
      </p>
    </main>
  );
}
