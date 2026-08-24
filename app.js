const alertContainer = document.querySelector('.alert');
const contentElement = document.querySelector('.alert-content-container');
const closeWindowButton = document.querySelector('.alert-btn-close');

const toastContainer = document.querySelector('.toast-container');

const mainContainer = document.querySelector('.main-container');

const listTodoContainer = document.querySelector('.list-todo-container')
const newTodoContainer = document.querySelector('.new-todo-container');

const btnCreateTodo = document.querySelector('.btn-create-todo');
const btnListTodo = document.querySelector('.btn-list-todo')

const form = document.querySelector('.todoForm');
const todoName = document.querySelector('#todoName');
const todoDesc = document.querySelector('#todoDesc');
const todoList = document.querySelector('.todoList');

const STORAGE_KEY = 'paraFazer@tasks';

let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let draggedTaskId = null; 

const saveTasks = () => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
        showToast('Não foi possível salvar localmente', 'error')
    }
    
}

// ALERTS
const showAlert = (content) => {
    resetAlert();
    
    alertContainer.addEventListener('click', (e) => {
        if (e.target === alertContainer) {
                alertContainer.classList.remove('show');
                resetAlert();
        };
    });

    closeWindowButton.addEventListener('click', (e) => {
        alertContainer.classList.remove('show');
        resetAlert();
    })

    alertContainer.classList.add('show');

    contentElement.appendChild(content);
};

const resetAlert = () => {
    contentElement.innerHTML = '';
};

// TOAST
const showToast = (msg, type) => {
    const toastElement = document.createElement('div');

    toastElement.className = `toast ${type}`;
    toastElement.textContent = msg;

    // ACESSIBILITY
    toastElement.setAttribute('role', 'status');

    toastContainer.appendChild(toastElement);
    requestAnimationFrame(() => toastElement.classList.add('show'));

    let isRemovedToast = false;
    const removeToast = () => {
        if (isRemovedToast) return;
        isRemovedToast = true;

        toastElement.classList.remove('show');
        toastElement.addEventListener('transitionend', () => 
            toastElement.remove(), { once: true }
        );
    };

    const timeout = setTimeout(removeToast, 3000);

    toastElement.addEventListener('click', () => {
        clearTimeout(timeout);
        removeToast();
    });
};

// TASKS MANIPULATIONS
const deleteTask = (index) => {
    btnCreateTodo.classList.replace('show', 'hide');

    const contentToAlert = document.createElement('div');
    contentToAlert.classList.add('alert-content')

    const askToConfirmDeleteElement = document.createElement('p');
    askToConfirmDeleteElement.textContent = 'Tem certeza que deseja excluir essa tarefa?'

    const confirmDeleteButton = document.createElement('button');
    confirmDeleteButton.classList.add('btn-confirm');
    confirmDeleteButton.textContent = 'DELETAR';
    confirmDeleteButton.addEventListener('click', () => {
        tasks.splice(index, 1);

        btnCreateTodo.classList.replace('hide', 'show');
        alertContainer.classList.remove('show');

        showToast('Tarefa excluída com sucesso!', 'sucess');
        resetAlert();
        saveTasks();
        listTasks();
    })

    const cancelDeleteButton = document.createElement('button');
    cancelDeleteButton.classList.add('btn-cancel');
    cancelDeleteButton.textContent = 'CANCELAR';
    cancelDeleteButton.addEventListener('click', () => {
        btnCreateTodo.classList.replace('hide', 'show');
        alertContainer.classList.remove('show');

        resetAlert();
    });

    const btnContainer = document.createElement('div');
    btnContainer.classList.add('btn-container');
    btnContainer.append(
        confirmDeleteButton,
        cancelDeleteButton,
    )

    contentToAlert.append(
        askToConfirmDeleteElement,
        btnContainer,
    );

    showAlert(contentToAlert);
};

const editTask = (item, index) => {
    btnCreateTodo.classList.replace('show', 'hide');

    const contentToAlert = document.createElement('div');
    contentToAlert.classList.add('alert-content');

    const askToModifyTaskElement = document.createElement('p');
    askToModifyTaskElement.textContent = 'Insira novos dados para a tarefa';

    const newTodoNameInput = document.createElement('input');
    newTodoNameInput.setAttribute('type', 'text');
    newTodoNameInput.setAttribute('placeholder', 'Novo Nome*');
    newTodoNameInput.value = item.name;

    const newTodoDescInput = document.createElement('input');
    newTodoDescInput.setAttribute('type', 'text');
    newTodoDescInput.setAttribute('placeholder', 'Nova descrição');
    newTodoDescInput.value = item.desc;

    const todoInputsContainer = document.createElement('div');
    todoInputsContainer.classList.add('todo-inputs-container');
    todoInputsContainer.append(
        newTodoNameInput,
        newTodoDescInput,
    )

    const confirmModifyButton = document.createElement('button');
    confirmModifyButton.classList.add('btn-confirm');
    confirmModifyButton.textContent = 'MODIFICAR';
    confirmModifyButton.addEventListener('click', () => {
        if (!newTodoNameInput.value) {
            newTodoNameInput.focus();
            showToast('O nome é obrigatório!', 'error');
            return;
        }

        tasks[index] = {
            id: item.id,
            name: newTodoNameInput.value,
            desc: newTodoDescInput.value || 'Sem descrição',
            checked: item.checked,
        };

        btnCreateTodo.classList.replace('hide', 'show');
        alertContainer.classList.remove('show');
        showToast('Tarefa modificada com sucesso!', 'sucess');
        resetAlert();
        saveTasks();
        listTasks();
    });

    const cancelModifyButton = document.createElement('button');
    cancelModifyButton.classList.add('btn-cancel');
    cancelModifyButton.textContent = 'CANCELAR';
    cancelModifyButton.addEventListener('click', () => {
        alertContainer.classList.remove('show');
        btnCreateTodo.classList.replace('hide', 'show');
        
        resetAlert();
    });

    const btnContainer = document.createElement('div');
    btnContainer.classList.add('btn-container');
    btnContainer.append(
        confirmModifyButton,
        cancelModifyButton,
    )

    contentToAlert.append(
        askToModifyTaskElement,
        todoInputsContainer,
        btnContainer,
    );

    showAlert(contentToAlert);
};

// DRAG AND DROP - REORDENAR TASKS
const reorderTasks = (draggedId, targetId, insertAfter) => {
    if (draggedId === targetId) return;

    const fromIndex = tasks.findIndex((t) => t.id === draggedId);
    if (fromIndex === -1) return;

    // remove a task arrastada do array
    const [movedTask] = tasks.splice(fromIndex, 1);

    // recalcula o índice do alvo (o splice acima desloca os índices)
    let toIndex = tasks.findIndex((t) => t.id === targetId);
    if (toIndex === -1) toIndex = tasks.length;
    if (insertAfter) toIndex += 1;

    // insere na nova posição
    tasks.splice(toIndex, 0, movedTask);

    saveTasks();
    listTasks();
};

const clearDragOverStyles = () => {
    document.querySelectorAll('.todoList > li').forEach((li) => {
        li.classList.remove('drag-over-top', 'drag-over-bottom');
    });
};

// RENDER TASKS
const listTasks = () => {
    if (tasks.length === 0) {
        btnCreateTodo.classList.replace('show', 'hide');
        btnListTodo.classList.replace('show', 'hide');

        const btnCreateFirstTask = document.createElement('button');
        btnCreateFirstTask.classList.add('btn-create-todo');
        btnCreateFirstTask.textContent = 'CRIAR NOVA TAREFA'
        btnCreateFirstTask.addEventListener('click', (e) => {
            e.preventDefault();
            showCreateTodoForm();
            listTodoContainer.innerHTML = '';
        })

        listTodoContainer.innerHTML = 'Não há tarefas criadas!'
        listTodoContainer.appendChild(btnCreateFirstTask);

        return;
    };

    listTodoContainer.innerHTML = '';
    todoList.innerHTML = '';

    tasks.forEach((item, index) => {
        const li = document.createElement('li');

        // DRAG AND DROP
        li.draggable = true;
        li.dataset.id = item.id;

        li.addEventListener('dragstart', (e) => {
            draggedTaskId = item.id;
            li.classList.add('dragging');
            e.dataTransfer.effectAllowed = 'move';
        });

        li.addEventListener('dragend', () => {
            li.classList.remove('dragging');
            clearDragOverStyles();
            draggedTaskId = null;
        });

        li.addEventListener('dragover', (e) => {
            e.preventDefault();
            if (item.id === draggedTaskId) return;

            const rect = li.getBoundingClientRect();
            const isBottomHalf = (e.clientY - rect.top) > rect.height / 2;

            clearDragOverStyles();
            li.classList.add(isBottomHalf ? 'drag-over-bottom' : 'drag-over-top');
        });

        li.addEventListener('dragleave', () => {
            li.classList.remove('drag-over-top', 'drag-over-bottom');
        });

        li.addEventListener('drop', (e) => {
            e.preventDefault();
            if (item.id === draggedTaskId || !draggedTaskId) return;

            const rect = li.getBoundingClientRect();
            const isBottomHalf = (e.clientY - rect.top) > rect.height / 2;

            reorderTasks(draggedTaskId, item.id, isBottomHalf);
        });

        const checkboxTask = document.createElement(`input`);
        checkboxTask.setAttribute('id', item.id);
        checkboxTask.setAttribute('type', 'checkbox');
        checkboxTask.addEventListener('change', (e) => {
            tasks[index].checked = checkboxTask.checked;
            saveTasks();

            if (tasks[index].checked === true){
                li.classList.add('checked');
                deleteElement.classList.add('hide');
                editElement.classList.add('hide');
                btnTaskContainer.classList.add('hide');
            } else {
                li.classList.remove('checked')
                deleteElement.classList.remove('hide');
                editElement.classList.remove('hide');
                btnTaskContainer.classList.remove('hide');
            };
        });

        const label = document.createElement('label');
        label.setAttribute('for', item.id);

        const nameElement = document.createElement('strong');
        nameElement.textContent = item.name;

        const descElement = document.createElement('p');
        descElement.textContent = item.desc;

        const btnTaskContainer = document.createElement('div');
        btnTaskContainer.classList.add('btn-task-container');

        const deleteElement = document.createElement('button');
        deleteElement.classList.add('btn-delete-task')
        deleteElement.setAttribute('title', 'Excluir')
        deleteElement.addEventListener('click', (e) => {
            e.preventDefault();
            deleteTask(index);
        });
        deleteElement.textContent = '🗑️';

        const editElement = document.createElement('button');
        editElement.classList.add('btn-modify-task');
        editElement.setAttribute('title', 'Editar');
        editElement.addEventListener('click', (e) => {
            e.preventDefault();
            editTask(item, index);
        });
        editElement.textContent = '✏️';

        checkboxTask.checked = item.checked;
        if (item.checked) {
            li.classList.add('checked');
            deleteElement.classList.add('hide');
            editElement.classList.add('hide');
            btnTaskContainer.classList.add('hide');
        };

        btnTaskContainer.append(
            deleteElement,
            editElement,
        );

        li.append(
            checkboxTask,
            label,
            btnTaskContainer,
        );

        label.append(
            nameElement,
            descElement,
        );

        todoList.appendChild(li);
    });
    listTodoContainer.appendChild(todoList);
};

// SWITCH COMPONENTS FUNCTION
const showListTodos = () => {
    newTodoContainer.classList.remove('animate-in');
    btnListTodo.classList.replace('show', 'hide');
    
    newTodoContainer.addEventListener('transitionend', () => {
        newTodoContainer.classList.replace('show', 'hide');
        listTodoContainer.classList.replace('hide', 'show');
        if (tasks.length !== 0) btnCreateTodo.classList.replace('hide', 'show');
    }, { once: true });

    listTasks();
};

const showCreateTodoForm = () => {
    newTodoContainer.classList.replace('hide', 'show'); 
    btnListTodo.classList.replace('hide', 'show');

    btnCreateTodo.classList.replace('show', 'hide');
    listTodoContainer.classList.replace('show', 'hide');

    requestAnimationFrame(() => {
        newTodoContainer.classList.add('animate-in')
    });

    listTasks();
}

// EVENTS LISTENERS
form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!todoName.value) {
        todoName.focus();
        showToast('O nome é obrigatório!', 'error');
        return;
    }

    const filledTask = {
        id: `TASK_${crypto.randomUUID()}`,
        name: todoName.value,
        desc: todoDesc.value || 'Sem descrição',
        checked: false,
    }

    tasks.push(filledTask);
    saveTasks();

    todoName.value = '';
    todoDesc.value = '';

    showToast('Tarefa adicionada com sucesso!', 'sucess');

    console.log(tasks);

    showListTodos();
});

btnCreateTodo.addEventListener('click', (e) => {
    e.preventDefault();

    showCreateTodoForm();
})

btnListTodo.addEventListener('click', (e) => {
    e.preventDefault();

    showListTodos();
})

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && alertContainer.classList.contains('show')) {
        alertContainer.classList.remove('show');
        resetAlert();
    };
});

// RENDER TASKS
if (tasks.length !== 0) btnCreateTodo.classList.replace('hide', 'show');
listTasks();