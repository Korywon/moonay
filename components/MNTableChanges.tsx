import { Table } from 'antd'

export type MNTableChangesData = {
  key: number;
  name: string;
  amount: number;
  balance: number;
  username: string,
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
      title: 'Username',
      dataIndex: 'username',
      key: 'username',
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
