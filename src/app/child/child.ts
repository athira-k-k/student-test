import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Studentservice } from '../studentservice';

@Component({
  selector: 'app-child',
  imports: [ReactiveFormsModule],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child implements OnInit{
  studentForm!:FormGroup
  formDetail:any;

  @Output() submitForm = new EventEmitter();
  @Input() student = null
  constructor(private fb:FormBuilder,private service:Studentservice){
     this.studentForm=this.fb.group({
      id:[''],
      name:['',[Validators.required]],
      email:['',[Validators.required,Validators.email]],
      age:['',[Validators.required,Validators.min(5),Validators.max(80)]],
      dob:['',[Validators.required]],
      gender:['',[Validators.required]],
      bio:['',[Validators.required]],
      term:['',[Validators.requiredTrue]]
     })
  }

  ngOnInit(): void {
    console.log("editing");
    if(this.student != null){
      
      this.studentForm.patchValue(this.student)
    }
  }

  fnSubmit(){
    if(this.studentForm.valid){
         this.service.fnAddForm(this.studentForm.getRawValue())
         this.studentForm.reset();
         this.submitForm.emit();
    }
    else{
      this.studentForm.markAllAsTouched();
    }
   
  }
  fnReset(){
    this.studentForm.reset();
  }
}
