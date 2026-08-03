import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-post',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './add-post.html',
  styleUrl: './add-post.css'
})
export class AddPost {
  private fb = inject(FormBuilder);
  private router = inject(Router);

  postForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(5)]],
    body: ['', [Validators.required, Validators.minLength(20)]]
  });

  onSubmit(): void {
    if (this.postForm.valid) {
      alert('Post added successfully!');
      this.router.navigate(['/posts']);
    }
  }
}