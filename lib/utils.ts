import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { NextResponse } from "next/server";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function WithErrorHandling(handler: (request: Request, params?: any) => Promise<NextResponse>) {
  return async (request: Request) => {
      try {
          return await handler(request);
      } catch (error) {
          console.error(error);
          return new NextResponse(`Internal Server Error: ${error}`, { status: 500 });
      }
  };
}
