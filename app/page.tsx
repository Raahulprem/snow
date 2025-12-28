import { Button } from "@/components/atom/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-3 justify-center items-center h-dvh">
      <h1 className="font-bold">Welcome to Fluxor 🤖 </h1>
      <h3>Landing Page 🚀</h3>
      <Button>
        <Link href="/organisations">Take a dive</Link>
      </Button>
    </div>
  );
}
