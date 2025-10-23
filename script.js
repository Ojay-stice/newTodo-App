document.addEventListener('DOMContentLoaded',()=>{
    const bugerIcon = document.getElementById('burgerMenu')
const xIcon = document.getElementById('xmark')
const mobileMenu = document.getElementById('mobileNav')

bugerIcon.addEventListener('click',()=>{
    mobileMenu.classList.toggle('left-[0]')
    xIcon.classList.toggle('hidden')
    bugerIcon.classList.toggle('hidden')
    console.log("hello")
})
xIcon.addEventListener('click',()=>{
    mobileMenu.classList.toggle('left-[0]')
    xIcon.classList.toggle('hidden')
    bugerIcon.classList.toggle('hidden')
    console.log("hello")
})

// grabbing and Adding todo


const addBtn = document.getElementById('btnAdd')
const todoSection = document.getElementById('todoSection')
// let todoDiv = document.querySelector('.todoDiv')
let form = document.getElementById('todo')
const wrapper = document.getElementById('wrapper')
// const todoWrapper = document.getElementById('todoWrapper')
// let delDiv = document.querySelector('.delDiv')

let newTime = new Date().toLocaleTimeString()
let newDate = new Date().toLocaleDateString()
console.log(newDate)
console.log(todoSection)


// wrapper.remove()
addBtn.addEventListener('click',(e)=>{
    e.preventDefault()
    let todo = form.todo.value.trim()
    if(!todo || todo == null || todo == " " ){
        form.todo.style.backgroundColor = "red"
    }else{
        form.todo.style.backgroundColor = ""
    }
    // const p = document.createElement('p')
    // p.textContent = todo.value
    // todoDiv.append(p)
    if(todo.length){
        
    todoSection.innerHTML +=`
        <div data-id="todoWrapper" class="lg:w-[600px] h-auto flex justify-between text-white backdrop-blur-xl bg-white/10 px-6 mt-6 ">
                <div class="todoDiv">
                    <p>${todo} --${newTime} --${newDate}</p>
                </div>
                <div class="delDiv border">
                   <i class="fa-solid fa-trash" data-type="delete"></i>
                </div>
            </div>
    `
    }
    // todoSection.innerHTML += `<p>${todo.value} --${newTime} --${newDate}</p>`
    console.log(todo)
    console.log(e)
    // delDiv.innerHTML += ` <i class="fa-solid fa-trash"></i>`
    form.todo.value = ""
})

todoSection.addEventListener('click',(e)=>{
   if(e.target.dataset.type === "delete"){
    e.target.offsetParent.remove()
       console.log(e.target)
   }
    // console.log(e)
    
})
const seacrchForm = document.querySelector('.search input')

const filterTodos = (searchValue)=>{
    let todoArray = Array.from(todoSection.children)
    const nonMatch = todoArray.filter((item)=>{
        console.log(item.textContent.includes(searchValue))
        return !item.textContent.toLowerCase().includes(searchValue)
    })
    nonMatch.forEach(element => {
        element.classList.add('hidden')
    });
     console.log(todoArray)

    todoArray.filter((item)=>{
        console.log(item.textContent.includes(searchValue))
        return item.textContent.toLowerCase().includes(searchValue)
    }).forEach(element => {
        element.classList.remove('hidden')
    });  
}

seacrchForm.addEventListener('keyup',(e)=>{
    const searchValue = seacrchForm.value.trim().toLowerCase()
    e.preventDefault()
    filterTodos(searchValue)

})
})
