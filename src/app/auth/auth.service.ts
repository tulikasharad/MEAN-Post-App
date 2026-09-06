import { Injectable } from "@angular/core";

import { HttpClient } from '@angular/common/http';
import { AuthData } from "./auth-data.model";
import { Subject } from 'rxjs';
import { Router } from '@angular/router';

import { environment } from '../../environments/environment';

const BACKEND_URL = environment.apiUrl + "/user";

@Injectable({ providedIn: "root"})
export class AuthService {
    private isAuthenticated = false;
    private token: string | undefined;
    private tokenTimer: any;
    private userId: string | undefined;
    private authStatusListener = new Subject<boolean>();

    constructor(private http: HttpClient,private router: Router) {
        this.token = this.getStoredValue("token");
        this.userId = this.getStoredValue("userId");
        this.isAuthenticated = !!this.token;
        if (this.token) {
        this.isAuthenticated = true;
        this.authStatusListener.next(true);

    }
    }

    getAuthStatusListener() {
        return this.authStatusListener.asObservable();
    }

    getToken() {
        return this.token || this.getStoredValue("token");
    }

    getIsAuth(){
        return this.isAuthenticated;
    }

    getUserId(){
        return this.userId;
    }

    createUser(email: string, password: string) {
        const authData: AuthData = { email, password };

        return this.http.post(BACKEND_URL + "/signup", authData).subscribe(() => {
            this.authStatusListener.next(false); // Emit status for successful signup
            this.router.navigate(['/login']);
        },error => {
            console.log("SIGNUP ERROR:", error);
            this.authStatusListener.next(false);
        });
    }

    login(email: string, password: string) {
        console.log("LOGIN METHOD CALLED");
        const authData: AuthData = { email, password };

        this.http.post<{ token: string, expiresIn: number, userId: string }>(
            BACKEND_URL + "/login",
            authData
        )
        .subscribe(response => {
            this.token = response.token;
            const expiresInDuration = response.expiresIn;
            console.log("expiresIn =", expiresInDuration);
   
            this.setStoredValue("token", response.token);
            this.setStoredValue("userId", response.userId);
            if(this.token){
                const expiresInDuration = response.expiresIn;
                this.tokenTimer = setTimeout(() => {
                    console.log("AUTO LOGOUT");
                    this.logout();
                }, expiresInDuration * 1000);
                this.isAuthenticated = true;
                this.userId = response.userId;
                this.authStatusListener.next(true); 
                this.router.navigate(['/']);
            }
        }, error => {
            console.log("ERROR CALLBACK RUNNING");
            this.authStatusListener.next(false);
        });
    }

    logout() {
        this.token = undefined;
        this.isAuthenticated = false;
        this.removeStoredValue("token");
        this.removeStoredValue("userId");
        this.authStatusListener.next(false);
        this.userId = undefined;
        clearTimeout(this.tokenTimer);
        this.router.navigate(['/']);
        
    }

    private getStoredValue(key: string): string | undefined {
        return typeof localStorage === "undefined" ? undefined : localStorage.getItem(key) || undefined;
    }

    private setStoredValue(key: string, value: string): void {
        if (typeof localStorage !== "undefined") {
            localStorage.setItem(key, value);
        }
    }

    private removeStoredValue(key: string): void {
        if (typeof localStorage !== "undefined") {
            localStorage.removeItem(key);
        }
    }
    
}