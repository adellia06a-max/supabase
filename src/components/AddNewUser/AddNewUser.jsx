import {useState} from 'react';
import { Form, Input, Button, Upload, Row, Col, Typography, message } from 'antd';
import { Upload as UploadIcon} from 'lucide-react'; // Импортируем нужные иконки
import { createUser, uploadPhoto } from '../../supabase/userService';
// shift + alt + o
const { Title } = Typography;

const AddNewUser = () => {
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    console.log('Success:', values);
    console.log(form)
    const photoUrl = await uploadPhoto(values.avatar[0].originFileObj);
    const userData = {
      ...values,
      avatar: photoUrl
    }
    createUser(userData).then((data) => {
      console.log('User created successfully!', data);
    });
    message.success('User updated successfully!');
  };

  // Стили для инпутов в стиле Modern UI
  const inputStyle = {
    borderRadius: '12px',
    padding: '10px 16px',
    fontSize: '15px'
  };

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px' }}>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        requiredMark={false}
      >
        <Row gutter={[24, 0]}>
          {/* First Name */}
          <Col span={12}>
            <Form.Item
              label={<strong>First Name</strong>}
              name="name"
            >
              <Input placeholder="Kutbergen" style={inputStyle} />
            </Form.Item>
          </Col>

          {/* Last Name */}
          <Col span={12}>
            <Form.Item
              label={<strong>Last Name</strong>}
              name="last_name"
            >
              <Input placeholder="Jyldyzbekov" style={inputStyle} />
            </Form.Item>
          </Col>

          {/* Phone Number */}
          <Col span={24}>
            <Form.Item
              label={<strong>Phone Number</strong>}
              name="phone_number"
            >
              <Input placeholder="+996 508 139 002" style={inputStyle} />
            </Form.Item>
          </Col>

          <Col span={24}>
            <Title level={4} style={{ margin: '24px 0 16px' }}>Personal Information</Title>
          </Col>

          {/* Country */}
          <Col span={12}>
            <Form.Item
              label={<strong>Country</strong>}
              name="location"
            >
              <Input placeholder="Kyrgyzstan" style={inputStyle} />
            </Form.Item>
          </Col>

          {/* INN (замена Zip Code) */}
          <Col span={12}>
            <Form.Item
              label={<strong>INN</strong>}
              name="inn"
            >
              <Input placeholder="12345678901234" style={inputStyle} />
            </Form.Item>
          </Col>

          {/* Avatar Upload */}
          <Col span={24}>
            <Form.Item
              label={<strong>Avatar</strong>}
              name="avatar"
              valuePropName="fileList"
              getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
            >
              <Upload
                name="avatar"
                listType="picture-card"
                maxCount={1}
                beforeUpload={() => false} // Чтобы не отправлялось сразу
              >
                <div>
                  <UploadIcon size={20} strokeWidth={2} style={{ marginBottom: 8 }} />
                  <div style={{ marginTop: 8 }}>Upload Photo</div>
                </div>
              </Upload>
            </Form.Item>
          </Col>
        </Row>

        {/* Кнопка сохранения */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px' }}>
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              style={{
                borderRadius: '25px',
                padding: '0 40px',
                height: '48px',
                backgroundColor: '#7259ff', // Цвет как на макете
                border: 'none',
                fontWeight: '600'
              }}
            >
              Save Changes
            </Button>
          </Form.Item>
        </div>
      </Form>
    </div>
  );
};

export default AddNewUser;