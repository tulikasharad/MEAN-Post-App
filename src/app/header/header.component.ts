import { Component, OnInit, OnDestroy } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from "../auth/auth.service";
import { Subscription } from "rxjs";
import { NgIf } from '@angular/common';
@Component({
    selector:'app-header',
    standalone: true,
    imports: [MatToolbarModule,RouterLink,RouterLinkActive,MatButtonModule,NgIf],
    templateUrl:'./header.component.html',
    styleUrls:['./header.component.css']
})
export class HeaderComponent implements OnInit, OnDestroy{
    userIsAuthenticated = false;
    private authListenerSubs: Subscription | undefined;
    constructor(private authService: AuthService){}
    ngOnInit() {

  this.authListenerSubs = this.authService
    .getAuthStatusListener()
    .subscribe(isAuthenticated => {
      this.userIsAuthenticated = isAuthenticated;
    });
}

    onLogout(){
        this.authService.logout();
    }
    ngOnDestroy(){
        this.authListenerSubs?.unsubscribe();

    }
}
