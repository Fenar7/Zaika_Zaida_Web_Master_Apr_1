import Image from "next/image";

export default function Home() {
  return (
    <div>
    <div className="flex flex-col gap-4 p-10">
      {/* Uses the default weight (400/Roman) */}
      <h1 className="text-4xl">Hello world (Normal)</h1>
      
      {/* Explicit bold weight (700) */}
      <h1 className="text-4xl font-bold">Hello world (Bold)</h1>
      
      {/* Explicit thin weight (100) */}
      <h1 className="text-4xl font-thin">Hello world (Thin)</h1>
      
      {/* Explicit heavy/extrabold weight (800) */}
      <h1 className="text-4xl font-extrabold">Hello world (Heavy)</h1>
    </div>
    </div>
  );
}
