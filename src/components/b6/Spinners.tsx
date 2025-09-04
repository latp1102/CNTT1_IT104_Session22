import React from 'react'
import { Spinner } from 'react-bootstrap'

export default function Spinners() {
  return (
    <div className='d-flex flex-column gap-3'>
    <Spinner animation='border' variant='primary'/>
    <Spinner animation='border' variant='secondary'/>
    <Spinner animation='border' variant='success'/>
    </div>
  )
}
