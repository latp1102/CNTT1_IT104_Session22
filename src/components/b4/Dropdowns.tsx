import React from 'react'
import { Dropdown } from 'react-bootstrap'

export default function Dropdowns() {
  return (
    <div>
        <Dropdown>
      <Dropdown.Toggle style={{border: "1px solid black"}} variant="white" id="dropdown-basic">
        Nguyễn Văn Nam
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item href="#/action-1">Cài đặt</Dropdown.Item>
        <Dropdown.Item href="#/action-2">Đổi mật khẩu</Dropdown.Item>
        <Dropdown.Item href="#/action-3">Đăng xuất</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
    </div>
  )
}
