import {Component, OnDestroy, OnInit } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { MatExpansionModule } from '@angular/material/expansion';
import { NgFor } from '@angular/common';
import { NgIf } from '@angular/common';
import { Post } from '../post.model';
import { PostsService } from '../posts.service';
import { Subscription } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatPaginatorModule } from '@angular/material/paginator';
import { AuthService } from '../../auth/auth.service';

@Component({
    selector:'app-post-list',
    standalone: true,
    imports: [MatExpansionModule,
       NgFor,NgIf,
       MatButtonModule,RouterLink,
       MatProgressSpinnerModule,
       MatPaginatorModule
      ],    
    templateUrl:'./post-list.component.html',
    styleUrls:['./post-list.component.css']
})

export class PostListComponent implements OnInit, OnDestroy {
    //posts=[
      //  {title:'First Post',content:'This is the first post\'s content'},
      //  {title:'Second Post',content:'This is the second post\'s content'},
      //  {title:'Third Post',content:'This is the third post\'s content'},
    //];
    posts: Post[] = [];
    isLoading = false;
    totalPosts = 0;
    postsPerPage = 2;
    pageSizeOptions = [1,2,5,10];
    userIsAuthenticated = false;
    userId: string | undefined;
    currentPage: number = 1;
    private postsSub ! : Subscription;
    private authStatusSub!: Subscription;

    constructor(public postsService: PostsService, private cd: ChangeDetectorRef, private authService: AuthService){}

    ngOnInit(){
      this.isLoading = true;
      this.postsService.getPosts(this.postsPerPage,1);
      this.userId = this.authService.getUserId();
      this.postsSub = this.postsService.getPostUpdateListener()
      .subscribe((postData: {posts:Post[], postCount: number}) => {
        this.isLoading = false;
        this.totalPosts = postData.postCount;
        this.posts= postData.posts;
        console.log(this.posts[0]);
        this.cd.detectChanges();
      });
      this.userIsAuthenticated = this.authService.getIsAuth();
      this.authStatusSub = this.authService.getAuthStatusListener().subscribe(isAuthenticated => {
      this.userIsAuthenticated = isAuthenticated;
      this.userId = this.authService.getUserId();
      });
    }

    onChangedPage(pageData: PageEvent) {
      this.isLoading = true;
      this.currentPage = pageData.pageIndex +1;
      this.postsPerPage = pageData.pageSize;
      this.postsService.getPosts(this.postsPerPage, this.currentPage);
      }

      onDelete(postId: string) {
  this.isLoading = true;

  this.postsService.deletePost(postId).subscribe({
    next: () => {
      this.postsService.getPosts(this.postsPerPage, this.currentPage);
    },
    error: () => {
      this.isLoading = false;
    }
  });
}

  
    ngOnDestroy() {
      this.postsSub.unsubscribe();
      this.authStatusSub.unsubscribe();
    }
}
