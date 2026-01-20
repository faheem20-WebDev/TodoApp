let Taskname=document.getElementById("taskName");
let datetime=document.getElementById("taskdatetime");
let para=document.getElementById("confirmationpara");
function savedata(){
    localStorage.setItem("TaskName",Taskname.value);
    localStorage.setItem("datetime",datetime.value);
    para.innerText="Task Added Successfully";
    para.style.color="green";
}

