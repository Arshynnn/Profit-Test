import { Modal, Descriptions, Tag, Image } from 'antd';

const AppealDetailModal = ({ appeal, onClose }) => {
  if (!appeal) return null;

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

  return (
    <Modal
      title={`Обращение #${appeal.id}`}
      open={!!appeal}
      onCancel={onClose}
      footer={null}
      width={700}
    >
      <Descriptions bordered column={1}>
        <Descriptions.Item label="ID">{appeal.id}</Descriptions.Item>
        <Descriptions.Item label="Категория">{appeal.category}</Descriptions.Item>
        <Descriptions.Item label="Адрес">{appeal.address}</Descriptions.Item>
        <Descriptions.Item label="Статус">
          <Tag color={getStatusColor(appeal.status)}>{appeal.status}</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="Дата регистрации">
          {appeal.created_at}
        </Descriptions.Item>
        <Descriptions.Item label="Описание">
          {appeal.description}
        </Descriptions.Item>
        <Descriptions.Item label="Координаты">
          Широта: {appeal.latitude}, Долгота: {appeal.longitude}
        </Descriptions.Item>
        <Descriptions.Item label="Фото">
          <Image
            src={appeal.photo}
            alt={`Фото обращения ${appeal.id}`}
            style={{ maxWidth: '100%' }}
          />
        </Descriptions.Item>
      </Descriptions>
    </Modal>
  );
};

export default AppealDetailModal;
