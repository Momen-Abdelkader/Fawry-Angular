import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostsContainerComponent } from './posts-container.component';

describe('PostsContainer', () => {
  let component: PostsContainerComponent;
  let fixture: ComponentFixture<PostsContainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostsContainerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostsContainerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
