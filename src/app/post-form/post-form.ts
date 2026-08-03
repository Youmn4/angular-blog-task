import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Post } from '../services/blog';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-post-form',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './post-form.html',
  styleUrl: './post-form.css'
})
export class PostForm {
  @Input() post!: Post;

  @Output() deletePost = new EventEmitter();

  onDelete(): void {
    if (this.post?.id) {
      this.deletePost.emit(this.post.id);
    }
  }
}