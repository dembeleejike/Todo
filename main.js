console.log('Hello World!');
/*
const todos = JSON.parse(localStorage.getItem('todo'))||[];

const textTodo = document.querySelector('.js-input');


const dateTodo = document.querySelector('.dateInput');




function addTodo(){

  
 
 const textTodoValue = textTodo.value.trim();
 const dateTodoValue = dateTodo.value;
 
 
  if (textTodoValue === '' || dateTodoValue === ''){alert('please fill the box');
  return;
  
  }
  
  
const DIV1 = document.querySelector('.js-display-container');

const DIV = document.createElement('div');
DIV.classList.add('divClass');

const LI = document.createElement('li');
LI.classList.add('liClass');
LI.innerHTML = textTodo.value;

const SPAN = document.createElement('span');
SPAN.classList.add('spanClass');
SPAN.innerHTML = dateTodo.value;
let CONT = document.createElement('div');
CONT.classList.add('button-container');
const SLASH = document.createElement('p');
SLASH.classList.add('buttonClass');
SLASH.innerHTML = '✓';
 



const DELETE = document.createElement('p');
DELETE.classList.add('buttonClass');
DELETE.innerHTML = '×';
SLASH.addEventListener('click', function () {
  LI.classList.toggle('completed');
  save();
});

DELETE.addEventListener('click', function () {
  DIV.remove();

  const index = todos.findIndex(todo =>
    todo.text === textTodoValue && todo.date === dateTodoValue
  );
  if (index > -1) {
    todos.splice(index, 1);
  }
  save();
});


CONT.append(SLASH,DELETE);
DIV.append(LI,SPAN,CONT);
DIV1.appendChild(DIV);

todos.push({
 text: textTodoValue,
 date: dateTodoValue
 
 
});
save();
console.log(todos);

textTodo.value = '';
dateTodo.value = '';

}
function save(){
  localStorage.setItem('todo',JSON.stringify(todos));
}
save();

*/
function ALERT(){
alert(`Welcome!

Plan tasks, set goals, and manage your time better.`);


}

ALERT();
const todos = JSON.parse(localStorage.getItem('todo')) || [];

const textTodo = document.querySelector('.js-input');
const dateTodo = document.querySelector('.dateInput');

function save() {
  localStorage.setItem('todo', JSON.stringify(todos));
}

function renderTodos() {
  const DIV1 = document.querySelector('.js-display-container');
  DIV1.innerHTML = '';

  todos.forEach(todo => {
    const DIV = document.createElement('div');
    DIV.classList.add('divClass');

    const LI = document.createElement('li');
    LI.classList.add('liClass');
    LI.innerHTML = todo.text;

    const SPAN = document.createElement('span');
    SPAN.classList.add('spanClass');
    SPAN.innerHTML = todo.date;

    const CONT = document.createElement('div');
    CONT.classList.add('button-container');

    const SLASH = document.createElement('button');
    SLASH.classList.add('buttonClass');
    SLASH.innerHTML = '✓';

    const DELETE = document.createElement('button');
    DELETE.classList.add('buttonClass');
    DELETE.innerHTML = '×';

    SLASH.addEventListener('click', () => {
      LI.classList.toggle('completed');
      save();
    });

    DELETE.addEventListener('click', () => {
      DIV.remove();
      const index = todos.findIndex(t => t.text === todo.text && t.date === todo.date);
      if (index > -1) {
        todos.splice(index, 1);
        save();
      }
    });

    CONT.append(SLASH, DELETE);
    DIV.append(LI, SPAN, CONT);
    DIV1.appendChild(DIV);
  });
}

// Render existing todos on page load
renderTodos();

function addTodo() {
  const textTodoValue = textTodo.value.trim();
  const dateTodoValue = dateTodo.value;

  if (textTodoValue === '' || dateTodoValue === '') {
    alert('please fill the box');
    return;
  }

  todos.push({ text: textTodoValue, date: dateTodoValue });
  save();
  renderTodos();

  textTodo.value = '';
  dateTodo.value = '';
}
/*
function ALERT(){
  
const welcome = document.querySelector('.welcomeParagraph');
welcome.innerHTML = 'Welcome!';

const innerWelcome = document.querySelector('.welcomeText');
innerWelcome.innerHTML = `Eugene Craft helps you stay organized.
Plan your tasks and manage your time better.`;

alert(`${welcome} 
${innerWelcome}`);
}
ALERT();
*/
