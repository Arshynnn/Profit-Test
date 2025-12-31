import { Table, Tag, Typography } from 'antd';

const { Title } = Typography;

const AppealsTable = ({ appeals, onAppealClick }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'В работе':
        return 'processing';
      case 'Решено':
        return 'success';
      case 'Отклонено':
        return 'error';
      default:
        return 'default';
    }
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
      sorter: (a, b) => a.id - b.id,
    },
    {
      title: 'Категория',
      dataIndex: 'category',
      key: 'category',
      responsive: ['sm'],
    },
    {
      title: 'Адрес',
      dataIndex: 'address',
      key: 'address',
    },
    {
      title: 'Статус',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={getStatusColor(status)}>{status}</Tag>
      ),
      filters: [
        { text: 'В работе', value: 'В работе' },
        { text: 'Решено', value: 'Решено' },
        { text: 'Отклонено', value: 'Отклонено' },
      ],
      onFilter: (value, record) => record.status === value,
    },
    {
      title: 'Дата регистрации',
      dataIndex: 'created_at',
      key: 'created_at',
      responsive: ['md'],
      sorter: (a, b) => new Date(a.created_at) - new Date(b.created_at),
    },
  ];

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{
        padding: '24px 24px 16px',
        background: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border-color)',
      }}>
        <Title level={3} style={{ margin: 0, color: 'var(--text-primary)' }}>
          Список обращений
        </Title>
      </div>
      <div style={{ flex: 1, overflow: 'auto', padding: '16px 24px' }}>
        <Table
          columns={columns}
          dataSource={appeals}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showSizeChanger: false,
            showTotal: (total, range) => `${range[0]}-${range[1]} из ${total} обращений`,
          }}
          onRow={(record) => ({
            onClick: () => onAppealClick(record),
            style: { cursor: 'pointer' },
          })}
          scroll={{ x: 'max-content' }}
        />
      </div>
    </div>
  );
};

export default AppealsTable;
