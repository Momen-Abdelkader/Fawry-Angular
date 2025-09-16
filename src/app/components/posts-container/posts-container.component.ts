import { Component, Input } from '@angular/core';
import { PostComponent } from '../post/post.component';
import { CommonModule } from '@angular/common';
import { Post } from '../../models/post';

@Component({
  selector: 'app-posts-container',
  standalone: true,
  imports: [PostComponent, CommonModule],
  templateUrl: './posts-container.component.html',
  styleUrl: './posts-container.component.css'
})
export class PostsContainerComponent {
  @Input() posts: Post[] = [];
}
