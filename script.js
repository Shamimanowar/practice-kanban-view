const containers = document.querySelectorAll('.column-wrapper');
const draggables = document.querySelectorAll('.draggable');

draggables.forEach(draggable => {
    draggable.addEventListener('dragstart', (event) => {
        draggable.classList.add('dragging');
    })
    draggable.addEventListener('dragend', (event) => {
        draggable.classList.remove('dragging')
    })
})

containers.forEach(container => {
    container.addEventListener('dragover', (event) => {
        event.preventDefault();
        const dragging = document.querySelector('.dragging');
        const dragAfter = getDragAfterElement(container, event.clientY);

        if(dragAfter){
            container.insertBefore(dragging, dragAfter);
        } else {
            container.appendChild(dragging);
        }

    })
})

const getDragAfterElement = (container, y) => {
    const draggableElements = [...container.querySelectorAll('.draggable:not(.dragging)')]

    return draggableElements.reduce((closest, item) => {
        const box = item.getBoundingClientRect();
        const offset = y - (box.top + box.height / 2)

        if (offset <= 0 && offset > closest.offset){
            return {offset, element: item}
        } else {
            return closest
        }
    }, {offset: Number.NEGATIVE_INFINITY}).element
}