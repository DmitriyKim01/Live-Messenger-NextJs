import bcrypt from "bcrypt";
import NextAuth, { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import authOptions from "@/lib/authOptions";

import prisma from "@/prisma/prismadb";

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST }; 
