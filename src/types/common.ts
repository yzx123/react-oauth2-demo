import type { FormProps } from 'antd';

// Type of error thrown by form.validateFields()
export type ValidateErrorEntity<T = unknown> = Parameters<
  Exclude<FormProps<T>['onFinishFailed'], undefined>
>[0];
