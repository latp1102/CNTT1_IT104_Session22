import React from 'react'
import { Button, Card } from 'react-bootstrap'

export default function Cards() {
  return (
    <div className='d-flex gap-3'>

      <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://genk.mediacdn.vn/139269124445442048/2023/6/6/macbook-air-15-inch-6-16860313066961124865501-1686038279968-168603828012719897017.jpg" />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <div className='d-flex justify-content-between align-items-center'>
        <Button variant="primary">Xem chi tiết</Button>
        <p className='mb-0'>30.000.000</p>
        </div>
      </Card.Body>
    </Card>
      <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://genk.mediacdn.vn/139269124445442048/2023/6/6/macbook-air-15-inch-6-16860313066961124865501-1686038279968-168603828012719897017.jpg" />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <div className='d-flex justify-content-between align-items-center'>
        <Button variant="primary">Xem chi tiết</Button>
        <p className='mb-0'>30.000.000</p>
        </div>
      </Card.Body>
    </Card>
      </div>
  )
}
