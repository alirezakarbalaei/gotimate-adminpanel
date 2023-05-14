import { NextResponse } from "next/server";


export default function middleware(req, res, next, jwt) {
    let token = req.cookies.get('access_token')
    let url = req.url;

    const dashboardPages = ['/dashboard', '/wallet', '/financial'];
    const authPages = ['/login', '/signup','/recoverypassword','/2fa'];
    // set to !token after edit
    if (!token && dashboardPages.some(page => url.includes(page))) {
        return NextResponse.redirect('http://localhost:3000/login');
    }
    
    if (token && authPages.some(page => url.includes(page))) {
    
        return NextResponse.redirect('http://localhost:3000/dashboard');
    }

}