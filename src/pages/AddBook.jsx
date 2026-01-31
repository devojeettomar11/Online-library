import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addBook } from '../redux/bookSlice'
import { useNavigate } from 'react-router-dom'


function AddBook() {
const [form, setForm] = useState({ title: '', author: '', category: '', description: '', rating: '' })
const dispatch = useDispatch()
const navigate = useNavigate()


function handleSubmit(e) {
e.preventDefault()
if (Object.values(form).some(v => v === '')) {
alert('All fields are required')
return
}
dispatch(addBook({ ...form, id: Date.now().toString() }))
navigate('/books')
}


return (
<form className="container" onSubmit={handleSubmit}>
<h2>Add Book</h2>
{Object.keys(form).map(key => (
<input key={key} placeholder={key} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} />
))}
<button>Add</button>
</form>
)
}


export default AddBook