import { Component, Input } from '@angular/core';
import { PostComponent } from '../post/post';
import { CommonModule } from '@angular/common';
import { Post } from '../../services/posts-service';

@Component({
  selector: 'app-posts-container',
  standalone: true,
  imports: [PostComponent, CommonModule],
  templateUrl: './posts-container.html',
  styleUrl: './posts-container.css'
})
export class PostsContainerComponent {
  @Input() posts: Post[] = [];
}
