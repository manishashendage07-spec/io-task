import { Component, OnInit } from '@angular/core';
import { Ipost } from '../../models/post';
import { posts } from '../../consts/posts';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  postsArr:Array<Ipost>=posts;

}
