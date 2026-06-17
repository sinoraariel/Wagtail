import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Layout } from "@/components/Style";
export default function page(){
    return (
    <Layout>
        <Card>
            <CardHeader>
                <CardTitle>
                   Module 1
                </CardTitle>
                <CardContent className="flex flex-col gap-4">
                    <ul className="list-disc pl-5 space-y-2">
                        <li>De le création au commencement des modifications</li>
                        <li>De le création au commencement des modifications</li>
                        <li>De le création au commencement des modifications</li>
                        <li>De le création au commencement des modifications</li>
                        <li>De le création au commencement des modifications</li>
                    </ul>
                </CardContent>
            </CardHeader>
        </Card>
    </Layout>)
}