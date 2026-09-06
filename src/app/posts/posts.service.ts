import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Router } from '@angular/router';

import { Post } from './post.model';
import { environment } from '../../environments/environment';

const BACKEND_URL = environment.apiUrl + "/posts";

@Injectable({
  providedIn: 'root'
})

export class PostsService{
    private posts: Post[]= [];
    private postsUpdated= new Subject<{posts:Post[], postCount: number}>();

    constructor(private http: HttpClient, private router: Router) {}

    getPosts(postPerPage: number, currentPage: number){
        const queryParams = `?pagesize=${postPerPage}&page=${currentPage}`;
        this.http.get<{message: string, posts: any[], maxPosts: number}>(BACKEND_URL + queryParams)
        .pipe(
            map(postData => {
                return {posts: postData.posts.map(post => {
                    return {
                        title: post.title,
                        content: post.content,
                        id: post._id,
                        imagePath: post.imagePath,
                        creator: post.creator
                    };
                }), maxPosts: postData.maxPosts};
            })
        )
            .subscribe((transformedPostData) => {
                console.log(transformedPostData);
                this.posts = transformedPostData.posts;
                this.postsUpdated.next({
                    posts: [...this.posts], 
                    postCount: transformedPostData.maxPosts});
            }, () => {
                this.posts = [];
                this.postsUpdated.next({ posts: [], postCount: 0 });
            });
    }

    getPostUpdateListener(){
        return this.postsUpdated.asObservable();
    }

    getPost(id: string){
        return this.http.get<{_id: string,
             title: string, content: string,
             imagePath: string,
             creator: string
            }>(`${BACKEND_URL}/${id}`);
    }

    addPost(title: string, content: string, image: File | null) {

  const postData = new FormData();

  postData.append("title", title);
  postData.append("content", content);

  if (image) {
    postData.append("image", image);
  }

  return this.http.post<{ message: string; post: any }>(
    BACKEND_URL,
    postData
  );
}


    updatePost(id: string, title: string, content: string, image: File | null, imagePath: string) {
        let postData: Post | FormData ;
        if(image instanceof File){
            postData = new FormData();
            postData.append("id",id);
            postData.append("title",title);
            postData.append("content",content);
            postData.append("image",image as File);
        } else {
            postData= {
               id: id,
               title: title,
               content: content,
                    imagePath: imagePath,
               creator: ""
            };
        }
        

        return this.http.put(
            `${BACKEND_URL}/${id}`,
            postData
        );

}

    deletePost(postId: string) {
    return this.http.delete<{message: string}>(`${BACKEND_URL}/${postId}`)
        
    }
}