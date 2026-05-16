import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TododashboardComponent } from './shared/component/tododashboard/tododashboard.component';
import { TodoformComponent } from './shared/component/todoform/todoform.component';
import { TodolistComponent } from './shared/component/todolist/todolist.component';
import { PostCardComponent } from './shared/component/post-card/post-card.component';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import { PostDashboardComponent } from './shared/component/post-dashboard/post-dashboard.component';



@NgModule({
  declarations: [
    AppComponent,
    TododashboardComponent,
    TodoformComponent,
    TodolistComponent,
    PostCardComponent,
    PostDashboardComponent,
    
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatCardModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
