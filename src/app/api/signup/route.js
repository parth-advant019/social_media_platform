import { prisma } from "@/lib/prisma";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, password } = body;

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password,
      },
    });

    return Response.json({ success: true, user });
  } catch (error) {
    return Response.json({ error: "User creation failed" });
  }
}
