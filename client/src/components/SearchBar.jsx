import { Form, InputGroup, Button } from 'react-bootstrap'
import { useState } from 'react'

export default function SearchBar({ onSearch }) {
    const [q, setQ] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        onSearch(q)
    }

    return (
        <Form onSubmit={handleSubmit} className='mb-3'>
            <InputGroup>
                <Form.Control placeholder='Search inside extracted text...' value={q} onChange={(e) => setQ(e.target.value)} />
                <Button type='submit'>Search</Button>
            </InputGroup>
        </Form>
    )
}
