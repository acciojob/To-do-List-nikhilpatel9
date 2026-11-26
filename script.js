//your code here
const inpt=document.getElementById("newTodoInput");
const btn=document.getElementById("addTodoBtn");
const lst=document.getElementById("todoList");

btn.addEventListener("click",()=>{
	if(!inpt.value) return;
	const li=document.createElement('li');
	li.textContent=inpt.value;
	lst.appendChild(li);
	inpt.value = "";
})
	