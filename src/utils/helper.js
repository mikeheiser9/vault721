import { notification } from 'antd';
//Helper functions
export const openNotificationWithIcon = (type, message) => {
  notification[type]({
    message: message,
  });
};


