import React from 'react'
import { Form } from 'react-bootstrap'

export default function Forms() {
  return (
    <div>
        <Form.Control size="lg" type="text" placeholder="Input lớn" />
      <br />
      <Form.Control type="text" placeholder="Input cỡ trung bình" />
      <br />
      <Form.Control size="sm" type="text" placeholder="Input cỡ bé" />
    </div>
  )
}
