import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Tag, Button } from 'antd';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

const AppealsMap = ({ appeals, onViewDetailsClick }) => {
  const center = appeals.length > 0
    ? [
        appeals.reduce((sum, a) => sum + a.latitude, 0) / appeals.length,
        appeals.reduce((sum, a) => sum + a.longitude, 0) / appeals.length
      ]
    : [51.1694, 71.4491];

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
    <MapContainer
      center={center}
      zoom={13}
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {appeals.map((appeal) => (
        <Marker
          key={appeal.id}
          position={[appeal.latitude, appeal.longitude]}
        >
          <Popup>
            <div>
              <strong>ID: {appeal.id}</strong>
              <br />
              <strong>Категория:</strong> {appeal.category}
              <br />
              <strong>Адрес:</strong> {appeal.address}
              <br />
              <strong>Статус:</strong>{' '}
              <Tag color={getStatusColor(appeal.status)} style={{ marginLeft: '4px' }}>
                {appeal.status}
              </Tag>
              <br />
              <Button
                type="primary"
                size="small"
                onClick={() => onViewDetailsClick(appeal)}
                style={{ marginTop: '8px' }}
              >
                Подробнее
              </Button>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default AppealsMap;
