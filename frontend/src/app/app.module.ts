import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { App } from './app';
import { HomeComponent } from './pages/home/home.component';
import { TasksComponent } from './pages/tasks/tasks.component';
import { AddTaskComponent } from './pages/add-task/add-task.component';
import { EditTaskComponent } from './pages/edit-task/edit-task.component';

@NgModule({
  declarations: [
   App,
   HomeComponent,
   TasksComponent,
   AddTaskComponent,
   EditTaskComponent
  ],
  imports: [
   BrowserModule,
   FormsModule,
   AppRoutingModule
  ],
  providers: [
   provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule {}
