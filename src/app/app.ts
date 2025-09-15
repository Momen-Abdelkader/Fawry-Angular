import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header';
import { PostsContainerComponent } from './components/posts-container/posts-container';
import { Post, PostsService } from './services/posts-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, HeaderComponent, PostsContainerComponent],
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  allPosts: Post[] = [];
  filteredPosts: Post[] = [];

  constructor(private postsService: PostsService) { }
  ngOnInit(): void {
    this.postsService.getPosts().subscribe((posts) => {
      this.allPosts = posts;
      this.filteredPosts = posts;
    });
  }

  onSearch(searchText: string) {
    if (!searchText) {
      this.filteredPosts = this.allPosts;
    }
    else {
      this.filteredPosts = this.allPosts.filter(post => 
        post.title.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()));
    }
  }

}
