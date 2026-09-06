import { Component, OnInit, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { NgIf } from '@angular/common';
import { PostsService } from '../posts.service';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { Post } from '../post.model';
import { ChangeDetectorRef } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService } from "../../auth/auth.service";
import { mimeType } from './mime-type.validator';
 @Component({
   selector: 'app-post-create',
   standalone: true,
   imports:[
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatCardModule,
    MatButtonModule,
    MatToolbarModule,
    NgIf,
    MatProgressSpinnerModule,
   ],
   templateUrl: './post-create.component.html',
   styleUrls:['./post-create.component.css']
 })

 export class PostCreateComponent implements OnInit, OnDestroy {
  enteredTitle = '';
  enteredContent = '';
  public post!: Post;
  isLoading = false;
  form!: FormGroup;
  imagePreview: string | ArrayBuffer | null = '';
  private mode= 'create';
  private postId: string | null = null;
  private authStatusSub!: Subscription;

  // reference the native file input so we can open it programmatically
@ViewChild('filePicker') filePicker!: ElementRef<HTMLInputElement>;


  constructor(
    public postsService: PostsService, 
    public route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(){
    this.authStatusSub = this.authService.getAuthStatusListener().subscribe(
      authStatus => {
        this.isLoading = false;
      }
    );
    this.form = new FormGroup({
      'title': new FormControl(null,{validators: [Validators.required, Validators.minLength(3)]
      }),
      'content': new FormControl(null,{validators: [Validators.required]
      }),
      'image': new FormControl(null)
         //{validators: [Validators.required]})
       // asyncValidators:[mimeType]
  });

    this.route.paramMap.subscribe((paramMap: ParamMap) => {
      if (paramMap.has('postId')) {
        this.mode = 'edit';
        this.postId = paramMap.get('postId');
        this.isLoading = true;
        this.postsService.getPost(this.postId!).subscribe({
          next: postData => {
            this.isLoading = false;
            this.post = {
              id: postData._id,
              title: postData.title,
              content: postData.content,
              imagePath: postData.imagePath,
              creator: postData.creator
            };
            this.form.patchValue({
              title: this.post.title,
              content: this.post.content,
              image: null
            });
             this.enteredTitle = this.post.title;
             this.enteredContent = this.post.content;
             this.cdr.detectChanges();
          },
          error: () => {
            this.isLoading = false;
            this.router.navigate(['/']);
          }
        });
      } else{
        this.mode = 'create';
        this.postId = null;
      }
    });
  }
// programmatically open the native file picker
onPickImage() {
  if (this.filePicker && this.filePicker.nativeElement) {
    this.filePicker.nativeElement.click();
  }
}

  onImagePicked(event: Event){
    console.log("image picked");
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.form.patchValue({image: file});
    this.form.get('image')?.updateValueAndValidity();
    console.log(file);
    console.log(this.form);
    if (file.type !== 'image/png' && file.type !== 'image/jpeg') {
    this.imagePreview = null;
    return;
  }
    const reader = new FileReader();
    reader.onload = () => {
      this.imagePreview = reader.result;
      this.cdr.detectChanges();
    };
    if (file) {
      reader.readAsDataURL(file);
    }
  }

  onSavePost(){

    if (this.form.invalid){
      console.log("FORM INVALID");
      return;
    }
    this.isLoading = true;

    const image = this.form.value.image;

    if (this.mode === 'create') {
      this.postsService.addPost(
        this.form.value.title, 
        this.form.value.content,
        this.form.value.image )
      .subscribe({
  next: (responseData) => {
    this.isLoading = false;
    this.router.navigate(['/posts']);
  },
  error: (err) => {
    console.log(err);
    this.isLoading = false;
  }
});
    } else {
      this.postsService.updatePost(
        this.postId!,
        this.form.value.title,
        this.form.value.content,
        this.form.value.image,
        this.post.imagePath
      )
      .subscribe({
  next: () => {
    this.isLoading = false;
    this.router.navigate(['/posts']);
  },
  error: (err) => {
    console.log(err);
    this.isLoading = false;
  }
});
    }
    this.form.reset();
    this.imagePreview = '';
  }
  ngOnDestroy(): void {
    this.authStatusSub.unsubscribe();
  }
 }

