import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from "@angular/router";


@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  designationList:any[]=[]
  roleList:any[]=[]
  employeeList:any[]=[]
  isCreateNewEmployeeVisible:boolean=false;
  stepList: any[] = [
    {
      stepName: 'Basic Details',
      isComplete: false,
    },
    {
      stepName: 'Skills',
      isComplete: false,
    },
    {
      stepName: 'Experience',
      isComplete: false,
    },
  ];
  activeStep: any=this.stepList[1];
  stepperCompletionValue:number=8;
  router: any;
  setActiveStep(step:any){
    this.activeStep=step;
  }
  employeeObj: any={
   "roleId": 0,
  "userName": "",
  "empCode": "",
  "empId": 0,
  "empName": "",
  "empEmailId": "",
  "empDesignationId": 0,
  "empContactNo": "",
  "empAltContactNo": "",
  "empPersonalEmailId": "",
  "empExpTotalYear": 0,
  "empExpTotalMonth": 0,
  "empCity": "",
  "empState": "",
  "empPinCode": "",
  "empAddress": "",
  "empPerCity": "",
  "empPerState": "",
  "empPerPinCode": "",
  "empPerAddress": "",
  "password": "",

  erpEmployeeSkills:[],
  ermEmpExperiences:[]
}
 empSkillObj:any={
      "empSkillId":0,
      "empId":0,
      "skill":"",
      "totalYearExp":0,
      "lastVersionUsed":""
    };

empExpObj:any={
  "empExpId": 0,
      "empId": 0,
      "companyName": "string",
      "startDate": "2025-12-10T06:47:09.484Z",
      "endDate": "2025-12-10T06:47:09.484Z",
      "designation": "string",
      "projectsWorkedOn": "string"
}
constructor(private http: HttpClient){

}
  ngOnInit(): void {
   this.loadDesignation();
   this.loadRoles();
   this.loadAllEmployees();
    this.router.navigate(['/']);
  }
gotoStep2(){
const currentStep=this.stepList.find(s=>s.stepName=='Skills');
currentStep.isComplete=true;
this.activeStep=this.stepList[1]
this.stepperCompletionValue=50;
}
addSkills(){
   const skillObj={
      "empSkillId":0,
      "empId":0,
      "skill":"",
      "totalYearExp":0,
      "lastVersionUsed":""
    };
 this.employeeObj.erpEmployeeSkills.unshift(skillObj)
}
gotoStep3(){
const currentStep=this.stepList.find(s=>s.stepName=='Experience');
currentStep.isComplete=true;
this.activeStep=this.stepList[2]
this.stepperCompletionValue=100;
}
 
saveEmployee(){
  debugger
this.http.post("https://freeapi.gerasim.in/api/EmployeeApp/CreateNewEmployee",this.employeeObj).subscribe((res:any)=>{
  if(res.result){
    console.log(" Data",res);
    alert("Employee Created Successfully");
    this.loadAllEmployees();
    this.isCreateNewEmployeeVisible=false;
     
  }else{
    alert("Error while creating employee");
  }
})

console.log("Employee Obj",this.employeeObj);
}

// saveEmployee() {

//   const payload = structuredClone(this.employeeObj);

//   payload.ermEmpExperiences.forEach((e:any) => {
//     e.startDate = new Date(e.startDate).toISOString();
//     e.endDate = new Date(e.endDate).toISOString();
//   });

//   console.log("FINAL PAYLOAD FIXED", payload);

//   this.http.post(
//     "https://freeapi.gerasim.in/api/EmployeeApp/CreateNewEmployee",
//     payload
//   ).subscribe({
//     next: () => alert("Employee Created Successfully ✅"),
//     error: err => console.error("API ERROR", err)
//   });
// }

addExp(){
const expObj={
     "empExpId": 0,
      "empId": 0,
      "companyName": "string",
      "startDate": "2025-12-10T06:47:09.484Z",
      "endDate": "2025-12-10T06:47:09.484Z",
      "designation": "string",
      "projectsWorkedOn": "string"
}
      this.employeeObj.ermEmpExperiences.unshift(expObj)

}

loadAllEmployees(){
  this.http.get("https://freeapi.gerasim.in/api/EmployeeApp/GetAllEmployee").subscribe((res:any)=>{ 
    console.log(res); 
    this.employeeList=res.data;              
})

}
loadDesignation(){
  this.http.get("https://freeapi.gerasim.in/api/EmployeeApp/GetAllDesignation").subscribe((res:any)=>{
    console.log(res);
    this.designationList=res.data;
  })
}
loadRoles(){
  this.http.get("https://freeapi.gerasim.in/api/EmployeeApp/GetAllRoles").subscribe((res:any)=>{
    console.log(res);
    this.roleList=res.data; 
  })
}

addNew(){
  this.activeStep=this.stepList[0];
  this.isCreateNewEmployeeVisible=true;
  
  
}

onEdit(id:number){
this.http.get("https://freeapi.gerasim.in/api/EmployeeApp/GetEmployeeByEmployeeId?id="+id).subscribe((res:any)=>{
  console.log("Employee Data",res);
  this.employeeObj=res.data;
  this.employeeObj.empId=id
  this.isCreateNewEmployeeVisible=true; 
  this.activeStep=this.stepList[0];
  
  
})
}

onDelete(id:number ){
const confirmDelete=confirm("Are you sure you want to delete this employee?");
if(confirmDelete){
  this.http.delete("https://freeapi.gerasim.in/api/EmployeeApp/DeleteEmployeeById?empid="+id).subscribe((res:any)=>{   
    if(res.result){
      alert("Employee Deleted Successfully");
      this.loadAllEmployees();
    }else{
      alert("Error while deleting employee");
    }
})
}
}

// updateEmployee() {

//   const payload = structuredClone(this.employeeObj);

//   payload.ermEmpExperiences.forEach((e:any) => {
//     e.startDate = new Date(e.startDate).toISOString();
//     e.endDate = new Date(e.endDate).toISOString();
//   });

//   console.log("FINAL PAYLOAD FIXED", payload);

//   this.http.put(
//     "https://freeapi.gerasim.in/api/EmployeeApp/UpdateEmployee",
//     payload
//   ).subscribe({
//     next: () => alert("Employee Updated Successfully ✅"),
//     error: err => console.error("API ERROR", err)
//   });
// }

 updateEmployee(){

this.http.put("https://freeapi.gerasim.in/api/EmployeeApp/UpdateEmployee",this.employeeObj).subscribe((res:any)=>{
  if(res.result){
    console.log(" Data",res);
    alert("Employee Updated Successfully");
     this.loadAllEmployees();
    this.isCreateNewEmployeeVisible=false;
  }else{
    alert("Error while updating employee");
  }
})
console.log("Employee Obj",this.employeeObj);
}
}
