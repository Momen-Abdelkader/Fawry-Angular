import { Component, Input } from '@angular/core';
import { Post } from '../../services/posts-service';

@Component({
  selector: 'app-post',
  standalone: true,
  imports: [],
  templateUrl: './post.html',
  styleUrl: './post.css'
})
export class PostComponent {
  @Input() post: Post | null = null;  
}
