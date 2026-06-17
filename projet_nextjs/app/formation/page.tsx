import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Layout } from "@/components/Style";
export default function page(){
    return (
    <Layout>
        <Card>
            <CardHeader>
                <CardTitle>
                    Plan de Formations
                </CardTitle>
                <CardContent className="flex flex-col gap-4">
                    <Link className="text-indigo-500 underline" href="/formation/module1">
                        Fondamentale 
                    </Link>
                    <Link className="text-indigo-500 underline" href="/formation/module2">
                        Introduction
                    </Link>
                    <Link className="text-indigo-500 underline" href="/formation/module3">
                        Final
                    </Link>
                </CardContent>
            </CardHeader>
        </Card>
    </Layout>)
}