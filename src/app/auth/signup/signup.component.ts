import { Component, OnInit, OnDestroy} from "@angular/core";
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { NgIf } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgForm } from '@angular/forms';
import { AuthService } from "../auth.service";
import { Subscription } from "rxjs";
import { ChangeDetectorRef } from '@angular/core';
@Component({
   standalone: true,
   imports:[ReactiveFormsModule, 
    FormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatCardModule,
    MatButtonModule,
    MatToolbarModule,
    NgIf,
    MatProgressSpinnerModule,
   ],
    templateUrl: './signup.component.html',
    styleUrls: ['./signup.component.css']

})

export class SignupComponent implements OnInit, OnDestroy {
    isLoading = false;
    private authStatusSub!: Subscription;

    constructor(public authService: AuthService, private cdr: ChangeDetectorRef){}

    ngOnInit() {
      this.authStatusSub = this.authService.getAuthStatusListener().subscribe(
        authStatus => {
          this.isLoading = false;
          this.cdr.detectChanges();
        }
      );
    }

    onSignup(form: NgForm) {
  if (form.invalid) {
    return;
  }
  this.isLoading = true;
  this.authService.createUser(form.value.email, form.value.password);

}

ngOnDestroy() {
    this.authStatusSub.unsubscribe();
  }
}
