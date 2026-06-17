import { Layout } from "@/components/Style";
import { ModeToggle } from "@/components/Theme-toggle";
import { Button } from "@/components/ui/button";
import Link from "next/link";
export default function Home() {
  return (
  <Layout>
    <h1>Learn Nextjs</h1>
    <ModeToggle/>
    <Link className="flex justofy-center text-indigo-500 underline" href="/formation">
      Plan de formation 
    </Link>
  </Layout>
)
}