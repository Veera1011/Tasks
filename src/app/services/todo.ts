import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'
})
export class Todo {
  LS:string='tasks';
  constructor(){}
  addStudent(task:string) {
    const data=this.getStudent();
    data.push(task);
    localStorage.setItem(this.LS,JSON.stringify(data));
    alert('Student saved!');
  }


  getStudent():string[]{
    const data=localStorage.getItem(this.LS);
    return data ? JSON.parse(data):[];
  }

  
  deleteStudent(index:number) {
    const data =this.getStudent();
    data.splice(index,1);
    localStorage.setItem(this.LS,JSON.stringify(data))
    alert('Student deleted!');
  }

  cleartask(){
    localStorage.removeItem(this.LS);
    alert('the localstrorage deleted!')
  }
}
