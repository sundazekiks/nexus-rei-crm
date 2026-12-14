import { headers } from "next/headers";
import { auth } from "@/lib/auth";
export async function GET() {
    const session = await auth.api.getSession(
        { headers: await headers() }
    );
    console.log(session);
    return Response.json({ session })
}

export async function POST() {
    const signIn = await auth.api.signInEmail({
        body: {
            email: 'michael@gmail.com',
            password: 'samokanimo'
        }
    })
    console.log(signIn);
    return Response.json({ signIn })
}

export async function DELETE() {
    try {
        await auth.api.signOut({ headers: await headers() });
        console.log("logged out")
        return Response.json({ message: "Out" })
    } catch (err) {
        console.log(err)
        return Response.json({ message: "Err: Out" })
    }
}