import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Studentservice {
  private storageKey="formdata"
  fnAddForm(savedata:any):void{
    let existingData=this.getForm()||[];

    if(savedata.id != null && savedata.id != ""){
      existingData = existingData.map(ex => ex.id == savedata.id ? savedata : ex);
    }else{
      savedata.id = crypto.randomUUID()
      existingData.push(savedata);

    }

    let strSavedData = JSON.stringify(existingData)
    localStorage.setItem(this.storageKey, strSavedData)
  }
  getForm():any[]{
   const formData=localStorage.getItem(this.storageKey)
   return formData?JSON.parse(formData):[];
  }
  deleteForm(id:any)
  {
    let existingData=this.getForm()||[]
    existingData = existingData.filter(data=>data.id != id)
    localStorage.setItem(this.storageKey,JSON.stringify(existingData))
  }
}
