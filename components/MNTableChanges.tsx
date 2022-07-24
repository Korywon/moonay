import { Badge, Table } from 'antd'

const StatusBadge = (status: string) => {
  return (
    <span>
      <Badge status="success" />{status}
    </span>
  )
}

export type MNTableChangesData = {
  key: number;
  name: string;
  status: string;
  amount: number;
  balance: number;
  createdAt: string;
}

const MNTableChanges = ({ data }: { data: MNTableChangesData[] }) => {
  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: StatusBadge,
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
    },
    {
      title: 'Balance',
      dataIndex: 'balance',
      key: 'balance',
    },
    {
      title: 'Created at',
      dataIndex: 'createdAt',
      key: 'createdAt',
    },
  ]

  return (
    <Table columns={columns} dataSource={data as any[]}/>
  )
}

export default MNTableChanges
