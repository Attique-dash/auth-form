import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export default async function Middleware(req) {
    const token = await getToken({req});
    const url = req.nextUrl;

    if(token){
        if(url.pathname === "/login") {
            return NextResponse.redirect( new URL("/dashboard", req.url))
        }
        return NextResponse.next();
    }

    if(url.pathname === "/"){
        return NextResponse.next();
    }
    return NextResponse.redirect(new URL("/", req.url)); 
}

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"]
};