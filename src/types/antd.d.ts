import type {
  ColumnGroupType as AntdEsColumnGroupType,
  ColumnType as AntdEsColumnType,
} from 'antd/es/table';
import type { Key } from 'antd/es/table/interface';
import type {
  ColumnGroupType as AntdLibColumnGroupType,
  ColumnType as AntdLibColumnType,
} from 'antd/lib/table';

// TODO: Make "key" & "dataIndex" union type for autocompletion when typings refactored
declare module 'antd/es/table' {
  interface ColumnType<RecordType> extends AntdEsColumnType<RecordType> {
    key: Key;
  }
  interface ColumnGroupType<RecordType> extends AntdEsColumnGroupType<RecordType> {
    key: Key;
  }
}

declare module 'antd/lib/table' {
  interface ColumnType<RecordType> extends AntdLibColumnType<RecordType> {
    key: Key;
  }
  interface ColumnGroupType<RecordType> extends AntdLibColumnGroupType<RecordType> {
    key: Key;
  }
}
