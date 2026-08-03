import { Component, OnInit, inject, signal } from '@angular/core';
import { BlogService, Post } from '../services/blog';
import { PostForm } from '../post-form/post-form';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [PostForm],
  templateUrl: './posts.html',
  styleUrl: './posts.css'
})
export class Posts implements OnInit {
  private blogService = inject(BlogService);
  
  posts = signal<Post[]>([]);

  ngOnInit(): void {
    this.blogService.getPosts().subscribe((data) => {
      this.posts.set(data);
    });
  }

  handleDelete(id: number): void {
    this.posts.update((oldPosts) => oldPosts.filter((p) => p.id !== id));
  }
}