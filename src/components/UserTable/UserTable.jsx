import { Table, Avatar, Button, Space, Typography, Tooltip } from 'antd';


const { Text } = Typography;

const UserTable = ({data}) => {
  // Ваши данные (обернуты в массив для таблицы)


  const columns = [
    {
      title: 'User',
      key: 'user',
      render: (_, record) => (
        <Space size="middle">
          <Avatar size={68} src={record.avatar} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <Text strong style={{ fontSize: '16px' }}>
              {`${record.name} ${record.last_name}`}
            </Text>
            <Text type="secondary" style={{ fontSize: '12px' }}>
              {`@${record.name.toLowerCase()}`}
            </Text>
          </div>
        </Space>
      ),
    },
    {
      title: 'Location',
      dataIndex: 'location',
      key: 'location',
      render: (text) => <Text style={{ color: '#595959' }}>{text}</Text>,
    },
    {
      title: 'Contact',
      key: 'action',
      align: 'right',
      render: (_, record) => (
        <Tooltip title={record.phone_number} color={"aqua"}>
        <Button type="primary" style={{ borderRadius: '4px', fontWeight: 500 }}>
          Contact
        </Button>
        </Tooltip>
      ),
    },

    
    {
        title: 'Action',
        key: 'action',
        render: () => {
            return (
                <Button danger>Delete</Button>
            )
        }
    }
  ];

  return (
    <div style={{ padding: '24px', background: '#fff' }}>
      <h2 style={{ marginBottom: '24px', fontSize: '24px' }}>Users</h2>
      <Table
        columns={columns}
        dataSource={data}
        rowKey="id"
        pagination={false}
        // Убираем лишние границы, чтобы было как на макете
        bordered={false}
      />
    </div>
  );
};

export default UserTable;