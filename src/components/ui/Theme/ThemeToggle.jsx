import { Switch } from 'antd';
import { BulbOutlined, BulbFilled } from '@ant-design/icons';
import { useTheme } from '../../../contexts/ThemeContext';
import './ThemeToggle.css';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="theme-toggle-container">
      <BulbOutlined className={`theme-icon ${theme === 'light' ? 'active' : ''}`} />
      <Switch
        checked={theme === 'dark'}
        onChange={toggleTheme}
        className="theme-switch"
      />
      <BulbFilled className={`theme-icon ${theme === 'dark' ? 'active' : ''}`} />
    </div>
  );
};

export default ThemeToggle;
