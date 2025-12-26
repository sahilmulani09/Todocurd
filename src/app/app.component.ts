import { Component, ElementRef, ViewChild } from '@angular/core';
import { Itodo } from 'src/shared/app';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  todosArr: Itodo[] = [
    { todoItems: 'JS', todoId: '1' },
    { todoItems: 'TS', todoId: '2' },
    { todoItems: 'Angular', todoId: '3' },
    { todoItems: 'DSA', todoId: '4' }
  ];

  isInEditmode = false;

  @ViewChild('todoitem') todoitem!: ElementRef;
  todoId!: string;

 

  ontodoadd() {
    const value = this.todoitem.nativeElement.value;
  
  if (value === '') return;


    this.todosArr.push({
      todoItems: value,
      todoId: Date.now().toString()
    });

    this.todoitem.nativeElement.value = '';
  }

  removeTodo(id:string){
    console.log(id)
     let getindex=this.todosArr.findIndex(a=>a.todoId===id)
    this.todosArr.splice(getindex,1)
  }

  trackById(index: number, todo: Itodo) {
    return todo.todoId;
  }

onedit(t:Itodo){
  this.todoId = t.todoId
  this.todoitem.nativeElement.value=t.todoItems
  this.isInEditmode=true
}


onupdate() {
  let update_todo: Itodo = {
    todoItems: this.todoitem.nativeElement.value,
    todoId: this.todoId
  }

  this.todoitem.nativeElement.value = "";

  let getindex = this.todosArr.findIndex(
    t => t.todoId === update_todo.todoId
  );

  this.todosArr[getindex] = update_todo;
  this.isInEditmode = false;
}



}
