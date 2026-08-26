import { Suspense } from "react";

export async function generateMetadata({ searchParams }) {
  const query = await searchParams;
  return Object.keys(query).length
    ? { robots: { index: false, follow: true } }
    : {};
}

async function QueryState({ searchParams }) {
  const query = await searchParams;
  return <p>Query keys: {Object.keys(query).join(", ") || "none"}</p>;
}

export default function Page({ searchParams }) {
  return (
    <main>
      <h1>Static page shell</h1>
      {Array.from({ length: 4000 }, (_, index) => (
        <p key={index}>Static shell row {index} pads the streamed response.</p>
      ))}
      <Suspense fallback={<p>Loading query state...</p>}>
        <QueryState searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

