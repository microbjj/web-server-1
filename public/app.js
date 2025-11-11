document.addEventListener('click', async (event) => {
    if (event.target.dataset.type === "remove") {
        const id = event.target.dataset.id
        await removeItem(id).then(() => {
            event.target.closest('li').remove()
        })
    }

    if (event.target.dataset.type === "edit") {
        const id = event.target.dataset.id
        await editItem(id).then((res) => {
            if (res) {
                event.target.closest('li').querySelector('.note-title').innerText = res
            }
        })
    }
})


async function removeItem(id) {
    await fetch(`/${id}`, {
        method:"DELETE"
    })
}

async function editItem(id) {
    const newTitle = prompt('Введите новое название').trim()
    if (!newTitle) {
        return
    }

    await fetch(`/${id}`, {
        method:"PUT",
        headers: {
            'content-type': 'application/json'
        },
        body: JSON.stringify({
            title: newTitle
        })
    })

    return newTitle
}