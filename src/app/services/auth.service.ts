import { HttpClient } from "@angular/common/http";
import { Injectable, signal } from "@angular/core";
import { LoginModel } from "../models/login.model";
import { BehaviorSubject } from "rxjs/internal/BehaviorSubject";
import { tap } from "rxjs/internal/operators/tap";

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private currentUserSubject = new BehaviorSubject<any>(null);
    currentUser$ = this.currentUserSubject.asObservable();
    // isLoggedIn = signal(!!sessionStorage.getItem('token'));

    constructor(private http: HttpClient) {
        const saved = sessionStorage.getItem('user');
        if(saved) {
            this.currentUserSubject.next(JSON.parse(saved));
        }
    }

    isLoggedIn(): boolean {
        return !!sessionStorage.getItem('token');
    }

    public loginApiCall(loginModel: LoginModel) {
        let url = 'https://dummyjson.com/auth/login';
        return this.http.post(url, loginModel).pipe(
            tap((response: any)=>{
                sessionStorage.setItem('token', response.accessToken);
                sessionStorage.setItem('user', JSON.stringify(response));
                this.currentUserSubject.next(response);
            })
        );
    }

    public logout() {
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('user');
        this.currentUserSubject.next(null);
    }
}