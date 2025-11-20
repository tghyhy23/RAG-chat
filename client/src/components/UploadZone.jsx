import { useRef } from 'react'
import { Button, Card } from 'react-bootstrap'

export default function UploadZone({ onUpload }) {
    const inputRef = useRef()

    const handleChange = (e) => {
        const files = Array.from(e.target.files || [])
        if (files.length) onUpload(files)
    }

    return (
        <Card className='mb-3 shadow-sm'>
            <Card.Body className='text-center'>
                <h5>Upload Documents</h5>
                <p className='text-muted'>PNG, JPG, SVG, PDF, CSV, TXT...</p>
                <input ref={inputRef} type='file' className='d-none' multiple onChange={handleChange} />
                <Button onClick={() => inputRef.current.click()}>Choose files</Button>
            </Card.Body>
        </Card>
    )
}
