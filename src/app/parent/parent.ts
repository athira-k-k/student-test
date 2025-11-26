import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Child } from '../child/child';
import { Studentservice } from '../studentservice';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-parent',
  imports: [Child, CommonModule],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent implements OnInit{
  students :any[] = [];
  showForm:boolean = false;
  editStudent = null;
  constructor(private student:Studentservice,private cdr:ChangeDetectorRef){}
  ngOnInit(): void {
    this.students = this.student.getForm();
    console.log(this.students);
    
  }

  fnAdd(){
    this.showForm = true
    this.editStudent=null;
    
  }

  fnFormSubmited(){
    this.showForm = false;
    this.students = this.student.getForm();
    this.editStudent=null;
  }

  fnEdit(id:string){
    debugger;
  this.cdr.detectChanges()
    this.editStudent = this.students.find(stu => stu.id == id)

    if(this.editStudent)
      this.showForm = true

  }

  fnDelete(id:string){
    this.student.deleteForm(id)
     this.students = this.student.getForm();
  }
  fnClose(){
    this.editStudent=null;
  }
}
