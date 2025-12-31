import { Card, Select, Input, Row, Col } from 'antd';
import { SearchOutlined, FilterOutlined } from '@ant-design/icons';
import './Filters.css';

const { Option } = Select;

const Filters = ({ statusFilter, setStatusFilter, searchText, setSearchText }) => {
  return (
    <Card className="filters-card" title={
      <div className="filters-title">
        <FilterOutlined /> Фильтры
      </div>
    }>
      <Row gutter={[12, 12]}>
        <Col xs={24} sm={24} md={10}>
          <div className="filter-group">
            <Select
              style={{ width: '100%' }}
              value={statusFilter}
              onChange={setStatusFilter}
              placeholder="Статус"
            >
              <Option value="all">Все статусы</Option>
              <Option value="В работе">В работе</Option>
              <Option value="Решено">Решено</Option>
              <Option value="Отклонено">Отклонено</Option>
            </Select>
          </div>
        </Col>
        <Col xs={24} sm={24} md={14}>
          <div className="filter-group">
            <Input
              placeholder="Поиск по категории или адресу"
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              allowClear
            />
          </div>
        </Col>
      </Row>
    </Card>
  );
};

export default Filters;
