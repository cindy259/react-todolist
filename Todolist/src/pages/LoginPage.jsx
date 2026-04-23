import { Button, Card, message, Form, Input } from 'antd'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function LoginPage() {
    const navigate = useNavigate()

    const [submitting, setSubmitting] = useState(false)

    const onFinish = async (values) => {
        try {
            // 1. 提交开始：设置 submitting 为 true，显示 loading
            setSubmitting(true)
            // 2. 模拟后端请求（1 秒延迟）：真实项目中这里是调用登录接口
            await new Promise((resolve) => setTimeout(resolve, 1000))
            // 3. 请求成功：执行原有登录逻辑
            console.log('表单提交成功:', values)
            // 3.1. 存登录状态
            localStorage.setItem('isLogin', '1')
            // 3.2. 加成功提示
            message.success('登录成功')
            // 3.3. 路由跳转
            navigate('/pending')
        } finally {
            // 4. 无论成功/失败，最终都关闭 loading（防止请求失败后按钮一直加载）
            setSubmitting(false)
        }
    }

    return (
        <div style={{ maxWidth: 420, margin: '80px auto' }}>
            <Card title='登录'>
                <Form layout="vertical" onFinish={onFinish}>
                    <Form.Item
                        label="邮箱"
                        name="email"
                        rules={[
                            { required: true, message: '请输入邮箱' },
                            { type: 'email', message: '请输入正确的邮箱格式' },
                            { max: 50, message: '邮箱长度不能超过50个字符' }
                        ]}
                    >
                        <Input placeholder="请输入邮箱" />
                    </Form.Item>

                    <Form.Item
                        label="密码"
                        name="password"
                        rules={[
                            { required: true, message: '请输入密码' },
                            { min: 6, message: '密码至少6位' },
                            {
                                pattern: /^(?=.*[A-Za-z])(?=.*\d).+$/,
                                message: '密码必须包含字母和数字'
                            }
                        ]}
                    >
                        <Input.Password placeholder="请输入密码（至少6位，包含字母+数字）" />
                    </Form.Item>

                    <Form.Item
                        label="确认密码"
                        name="confirmPassword"
                        dependencies={['password']}
                        rules={[
                            { required: true, message: '请确认密码' },
                            ({ getFieldValue }) => ({
                                validator(_, value) {
                                    if (!value || getFieldValue('password') === value) {
                                        return Promise.resolve()
                                    }
                                    return Promise.reject(new Error('两次输入的密码不一致'))
                                },
                            }),
                        ]}
                    >
                        <Input.Password placeholder="请再次确认密码" />
                    </Form.Item>

                    <Button
                        type="primary"
                        htmlType="submit"
                        block
                        loading={submitting} // 登录过程中显示 loading
                        disabled={submitting} // 登录过程中禁用按钮，防止重复提交  
                    >
                        登录
                    </Button>
                </Form>
            </Card>
        </div>
    )
}