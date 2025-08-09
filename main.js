// // События - Events
// // События - это сообщения о том, что что-то произошло(ползователь кликнул,нажал клавишу,загрузил документ).
// // DOM - элементы генерируют события

// // target - источник события
// // Event - объект события 
// // handler - слушатель
// // addEventListener - регистрация
// // removeEventListener - удаление

// const btn = document.getElementById('btn')
// function onClick(e) {
//     alert('Button clicked', e.target)
// }
// btn.addEventListener('click', onClick)

// // Event - содержит информацию: type, target, currentTarget, timeStamp
// // Методы: preventDefault() - отменить действие

// const link = document.getElementById('link')
// link.addEventListener('click', function(e) {
//     e.preventDefault() // отмена перехода
//     alert("Переход отменён!")
// })

// Находит элемент по айди
// const minus = document.getElementById('minus')
// const countElement = document.getElementById('count')
// const plus = document.getElementById('plus')

// let count = 0

// plus.addEventListener('click', () => {
//     count++
//     countElement.textContent = count
// })
// minus.addEventListener('click', () => {
//     count--
//     countElement.textContent = count
// })

// addEventListener('Click', ...) - добавляет реакцию на нажатие кнопки

// ========== to do list =========
const input = document.getElementById('input')
const addBtn = document.getElementById('addBtn')
const list = document.getElementById('list')

addBtn.addEventListener('click', () => {
    const text = input.value.trim()
    if(text !== "") {
        // Создаем элемент списка
        const li = document.createElement('li')
        li.textContent = text

        // Кнопка удалить
        const del = document.createElement('span')
        del.textContent = '🗑'
        del.className = 'delete'
        del.addEventListener('click', () => {
            li.remove()
        })
        li.appendChild(del)
        list.appendChild(li)
        input.value = "" // очищаем поле
    }
})