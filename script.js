const input = document.getElementById("taskInput")
const addBtn = document.getElementById("addBtn")
const list = document.getElementById("taskList")

let tasks = JSON.parse(localStorage.getItem("tasks")) || []

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks))
}

function render() {
  list.innerHTML = ""
  tasks.forEach((t, i) => {
    let li = document.createElement("li")
    li.textContent = t.text
    if (t.done) li.classList.add("done")
    li.addEventListener("click", () => {
      tasks[i].done = !tasks[i].done
      save()
      render()
    })
    let del = document.createElement("button")
    del.textContent = "X"
    del.addEventListener("click", (e) => {
      e.stopPropagation()
      tasks.splice(i, 1)
      save()
      render()
    })
    li.appendChild(del)
    list.appendChild(li)
  })
}

addBtn.addEventListener("click", () => {
  if (input.value.trim() !== "") {
    tasks.push({ text: input.value.trim(), done: false })
    input.value = ""
    save()
    render()
  }
})

render()
