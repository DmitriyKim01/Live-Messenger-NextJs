import bcrypt from "bcrypt";
import prisma from "@/lib/prismadb";
import { NextResponse } from "next/server";
import { WithErrorHandling } from "@/lib/utils";

export async function RegisterUser(request: Request) {
    const body = await request.json();
    const{
        email,
        password,
    } = body;

    if (!email || !password) {
        return new NextResponse("Email and password are required", {status: 400});
    }

    const name = email.split('@')[0];
    const hashedPassword = await bcrypt.hash(password, 15);

    const user = await prisma.user.create({
        data: {
            email,
            name,
            hashedPassword,
        },
    });
    return NextResponse.json(user);
}

export const POST = WithErrorHandling(RegisterUser);
