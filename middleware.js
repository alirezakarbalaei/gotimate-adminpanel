import { NextResponse } from "next/server";
import Cookies from 'js-cookie'
import recoverypassword from "./pages/recoverypassword";
import { useRouter } from 'next/router'

export default function middleware(req) {
    let verify = req.cookies.get('access_token')
    let url = req.url;
    const dashboardPages = ['/dashboard', '/wallet', '/financial'];
    const authPages = ['/login', '/signup','/recoverypassword','/2fa'];
    // set to !verify after edit
    if (!verify && dashboardPages.some(page => url.includes(page))) {
        return NextResponse.redirect('http://localhost:3000/login');
    }
    
    if (verify && authPages.some(page => url.includes(page))) {
        return NextResponse.redirect('http://localhost:3000/dashboard');
    }

}