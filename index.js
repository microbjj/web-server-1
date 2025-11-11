import express from 'express'
import path from 'path'
import {addNote, editNotes, getNotes, removeNotes} from "./notes.controller.js";
import {fileURLToPath} from "url";

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const port = 3000
const app = express()

app.set('view engine', 'ejs')
app.set('views', 'pages')

app.use(express.json())
app.use(express.static(path.resolve(__dirname, "public")))
app.use(express.urlencoded({
    extended: true
}))

app.get('/', async (req, res) => {
    res.render('index', {
        title: 'Express app',
        notes: await getNotes(),
        created: false
    })
})

app.post('/', async (req, res) => {
    await addNote(req.body.title)
    res.render('index',{
        title: 'Express app',
        notes: await getNotes(),
        created: true
    })
})

app.put('/:id', async (req, res) => {
    const id = req.params.id
    await editNotes(id, req.body.title)
    res.status(200).render('index',{
        title: 'Express app',
        notes: await getNotes(),
        created: false
    })
})

app.delete('/:id', async (req, res) => {
    const id = req.params.id
    await removeNotes(id)
    res.status(204).render('index',{
        title: 'Express app',
        notes: await getNotes(),
        created: false
    })
})

app.listen(port, () => {
    console.log(`Server has been started on port ${port}`)
})