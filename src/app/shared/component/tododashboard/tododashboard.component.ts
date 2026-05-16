import { Component, Input, OnInit } from '@angular/core';
import { Itodo } from '../../models/todo';

@Component({
  selector: 'app-tododashboard',
  templateUrl: './tododashboard.component.html',
  styleUrls: ['./tododashboard.component.scss']
})
export class TododashboardComponent implements OnInit {
  @Input() getinputdata!: Array<Itodo>;
  todoArr: Array<Itodo> = [
    {
      todoItem: "Learn Angular",
      todoId: "101"
    },
    {
      todoItem: "Practice TypeScript",
      todoId: "102"
    },

  {
    todoItem: "Build Todo App",
    todoId: "103"
  },

  {
    todoItem: "Learn RxJS",
    todoId: "104"
  },

  {
    todoItem: "Create Portfolio",
    todoId: "105"
  }
];
  constructor() { }


  ngOnInit(): void {
  
  }

}


