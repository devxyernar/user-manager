const userForm = document.getElementById('user-form');
const userList = document.getElementById('user-list-container');
const totalUsers = document.getElementById('stats-total-users');
const activeUsers = document.getElementById('stats-active-users');
const statsAverageAge = document.getElementById('stats-average-age');
const errNotification = document.getElementById('user-form-error');
const notifications = document.getElementById('user-notification-container');


let users = [
    {
        id: "1",
        name: 'Vladilen',
        age: 25,
        status: true
    },
    {
        id: '2',
        name: 'Vladilen',
        age: 30,
        status: true
    },
    {
        id: '3',
        name: 'Vladilen',
        age: 25,
        status: false
    },
]





function render() {
    userList.innerHTML = ''
    if(users.length === 0) {
        userList.innerHTML = '<h4 class="text-center ">Users List is empty!</h4>'
    }
    for(let i = 0; i < users.length; i++) {
        userList.insertAdjacentHTML('beforeend', getUserTemplate(users[i], i))
    }


    totalUsers.textContent = users.length
    activeUsers.textContent = users.filter(user => user.status === true).length
    statsAverageAge.textContent = (users.reduce((acc, user) => acc + user.age, 0) / users.length).toFixed(1)
}

render();


userForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const userId = document.getElementById('user-id-input').value.trim()
    const userName = document.getElementById('user-name-input').value.trim()
    const userAge = document.getElementById('user-age-input').value
    const userStatus = document.getElementById('user-active-checkbox')

    if (!userId || !userName || !userAge ) {
        errNotification.textContent = 'Please fill in all fields'
        errNotification.classList.remove('d-none')
        return
    }

    const isDuplicate  = users.some(user => user.id === userId) 

    if (isDuplicate) {
        errNotification.textContent = 'User ID already exists'
        errNotification.classList.remove('d-none')
        return
    }

    if (userAge < 18 || userAge > 120) {
        errNotification.textContent = 'User age must be between 18 and 120'
        errNotification.classList.remove('d-none')
        return
    }

    

    let isActive = userStatus.checked


    const newUser = {
        id: String(userId),
        name: userName,
        age: Number(userAge),
        status: isActive,
    }

    users.push(newUser)
    render()
    userForm.reset()
    errNotification.classList.add('d-none')
})

userList.addEventListener('click', (e) => {
    if(e.target.dataset.type === 'remove') {
        const index = e.target.dataset.index
        users.splice(index, 1)
        render()
    }
})


function getUserTemplate(user,index) {
    return `
    <li
        class="list-group-item d-flex justify-content-between align-items-left"
    >
    <span class="user-card">
        <span class="user-card__id">${user.id}</span>
        <span class="user-card__name">${user.name}</span>
        <span class="user-card__name">${user.age}</span>
        <span class="user-card__status">${user.status ? 'Active' : 'Inactive'}</span> </span>
    <span class="btn btn-small btn-danger" data-index="${index}" data-type="remove">&times;</span>
    </span>
    </li>
    `
}