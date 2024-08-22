import bcrypt from "bcrypt";
import prisma from "@/prisma/prismadb";
import { NextResponse } from "next/server";
import { WithErrorHandling } from "@/lib/utils";

export async function RegisterUser(request: Request) {
    const body = await request.json();
    const{
        emailAddress,
        password,
        confirmPassword
    } = body;
    console.log(body);

    if (!emailAddress || !password) {
        return new NextResponse("Email and password are required", {status: 400});
    }

    const name = emailAddress.split('@')[0];
    const hashedPassword = await bcrypt.hash(password, 15);

    const user = await prisma.user.create({
        data: {
            email: emailAddress,
            name,
            hashedPassword,
        },
    });
    return NextResponse.json(user);
}

export const POST = WithErrorHandling(RegisterUser);
