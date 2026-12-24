import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { campusNow } from "@/lib/campus-time";
import CreateForm from "./create-form";

export default async function CreatePoolsPage() {
    const session = await getServerSession(authOptions);
    if (!session) redirect("/api/auth/signin?callbackUrl=/create-pools");
    // The browser checks this before sending, because the form is cleared after an error.
    return <CreateForm earliest={campusNow().toISOString().slice(0, 16)} />;
}
