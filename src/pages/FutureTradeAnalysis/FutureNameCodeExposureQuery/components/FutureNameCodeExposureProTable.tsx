import { nameCodeExposureUsingGet } from '@/services/raiden/attributionRead';
import { ActionType, ProColumns, ProTable } from '@ant-design/pro-components';
import moment from 'moment';
import React, { useRef } from 'react';

const FutureNameCodeExposureProTable: React.FC = () => {
  const actionRef = useRef<ActionType>();
  const columns: ProColumns<API.FutureNameCodeExposureDto>[] = [
    {
      title: '品种代码',
      dataIndex: 'nameCode',
      search: false,
    },
    {
      title: '交易日',
      dataIndex: 'tradingDay',
      valueType: 'date',
      initialValue: moment().format('YYYY-MM-DD'),
      search: {
        transform: (value: any) => String(Date.parse(value)),
      },
    },
    {
      title: '品种敞口',
      dataIndex: 'exposure',
      sorter: (a, b) => a.exposure - b.exposure, // 设置 sorter 函数
      search: false,
    },
  ];
  const getExposureData = async (params: { tradingDay?: string }) => {
    const result = await nameCodeExposureUsingGet({
      ...(params.tradingDay && { recordDate: params.tradingDay }),
    });
    if (result.status !== 0 || !Array.isArray(result.res)) {
      return { data: [], success: false };
    }
    return {
      data: [...result.res].sort((a, b) => a.nameCode.localeCompare(b.nameCode)),
      success: true,
    };
  };
  return (
    <>
      <ProTable<API.FutureNameCodeExposureDto, { tradingDay?: string }>
        columns={columns}
        actionRef={actionRef}
        request={getExposureData}
        rowKey={'id'}
        pagination={{
          pageSize: 100,
          onChange: (page) => console.log(page),
        }}
        dateFormatter="string"
        headerTitle="日终品种敞口"
      />
    </>
  );
};
export default FutureNameCodeExposureProTable;
