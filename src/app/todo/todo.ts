import { Component, OnInit, Input, OnChanges, SimpleChanges, OnDestroy, DoCheck, AfterViewInit, AfterViewChecked, AfterContentInit, AfterContentChecked } from '@angular/core';
import { Todo } from '../services/todo';

@Component({
  selector: 'app-todo',
  standalone: false,
  templateUrl: './todo.html',
  styleUrl: './todo.css'
})
export class TODO implements OnInit,OnChanges,OnDestroy,DoCheck,AfterViewInit,AfterViewChecked,AfterContentInit,AfterContentChecked{
 @Input() sample: string = '';
 task:string='';
 tasks:string[]=[];

  constructor(private todoService: Todo) {}

  ngOnChanges(changes: SimpleChanges): void {
      console.log(changes['sample'])
  }

 
ngOnInit(){
this.tasks =  this.todoService.getStudent();
console.log('onint')
  
}
ngDoCheck(): void {
    console.log('change detected')
}

ngAfterContentInit(): void {
    console.log('contentinit')
}
ngAfterContentChecked(): void {
    console.log('contentchecked')
}

ngAfterViewInit(): void {
    console.log('viewinit')
}
ngAfterViewChecked(): void {
    console.log('viewchecked')
}
 
  saveStudent() {
    this.todoService.addStudent(this.task);
    this.task='';
    this.tasks=this.todoService.getStudent()
  }




  deleteStudent(i:number) {
    this.todoService.deleteStudent(i);
   this.tasks=this.todoService.getStudent();
  }

    ngOnDestroy(): void {
        console.log('tododestroyed')
    }

}
