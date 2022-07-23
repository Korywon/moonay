import { Badge, Table } from 'antd'

const StatusBadge = () => {
  return (
    <span>
      <Badge status="success" />Finished
    </span>
  )
}

const MNTable = () => {
  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name'
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: StatusBadge
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount'
    },
    {
      title: 'Balance',
      dataIndex: 'balance',
      key: 'balance'
    }
  ]

  const data = [
    {
      key: 1,
      name: 'league of legends',
      amount: -50.00,
      balance: 200.00
    },
    {
      key: 2,
      name: 'nendoroid',
      amount: 20.00,
      balance: 220.00
    },
    {
      key: 3,
      name: 'commission',
      amount: -30.00,
      balance: 190.00
    }
  ]

  return (
    <Table columns={columns} dataSource={data}/>
  )
}

export default MNTable
