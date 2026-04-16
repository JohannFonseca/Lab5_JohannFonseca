// ==========================================
// LÓGICA DE LA APLICACIÓN DE TAREAS (Lab5)
// ==========================================

// 1. Referencias a los elementos del DOM que vamos a manipular
const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');
const pendingCounter = document.getElementById('pendingCounter');
const notificationContainer = document.getElementById('notification-container');

// 2. Función para actualizar el contador de tareas pendientes
function updateCounter() {
    // Obtenemos todos los elementos de la lista
    const totalItems = document.querySelectorAll('.task-item');
    // Filtramos los que NO tienen la clase 'completed'
    let count = 0;
    totalItems.forEach(item => {
        if (!item.classList.contains('completed')) {
            count++;
        }
    });

    // Actualizamos el texto en el DOM con el nuevo valor
    pendingCounter.textContent = count;
}

// 3. Función para mostrar notificaciones personalizadas (Toasts)
function showNotification(message) {
    // Creamos el elemento del toast
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;

    // Lo agregamos al contenedor
    notificationContainer.appendChild(toast);

    // Lo eliminamos del DOM después de que termine la animación (3 segundos)
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// 3. Función principal para agregar una nueva tarea
function addTask() {
    // Aquí obtengo el valor del input y uso .trim() para quitar espacios al inicio y final
    const text = taskInput.value.trim();

    // Aquí valido que no esté vacío antes de continuar
    if (text === "") {
        // En lugar de un alert básico, usamos nuestra nueva notificación
        showNotification("¡Opps! No se permite ingresar una tarea vacía.");
        return;
    }

    // Aquí creo el elemento de la tarea principal (el contenedor 'li')
    const li = document.createElement('li');
    li.className = 'task-item';

    // Creamos el contenedor del texto de la tarea
    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = text;

    // Aquí agrego el evento para marcar como completada al hacer click en el texto
    span.addEventListener('click', () => {
        // Usamos classList.toggle para poner o quitar la clase 'completed'
        li.classList.toggle('completed');
        // Cada vez que cambia el estado, actualizo el contador
        updateCounter();
    });

    // Aquí creo el botón para eliminar la tarea
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Eliminar';

    // Agregamos el evento de click para eliminar el elemento del DOM
    deleteBtn.addEventListener('click', () => {
        // Usamos .remove() para quitar el elemento directamente del DOM
        li.remove();
        // Al eliminar una tarea, también debemos actualizar el contador
        updateCounter();
    });

    // Construimos la estructura de la tarea: li -> span + button
    li.appendChild(span);
    li.appendChild(deleteBtn);

    // Finalmente, agregamos la tarea a la lista principal (ul)
    taskList.appendChild(li);

    // EXTRA: Limpiar el input después de agregar una tarea y poner el foco de nuevo
    taskInput.value = "";
    taskInput.focus();

    // Actualizamos el contador inicial al agregar la tarea
    updateCounter();
}

// 4. Configuración de Eventos Iniciales

// Al hacer clic en el botón de agregar
addButton.addEventListener('click', addTask);

// También permitimos agregar tareas al presionar la tecla "Enter"
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Inicializamos el contador en cero al cargar la página (por si acaso)
updateCounter();
