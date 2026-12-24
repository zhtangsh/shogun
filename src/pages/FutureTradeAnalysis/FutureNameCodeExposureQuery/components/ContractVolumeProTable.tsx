import { contractVolumeListUsingGet } from '@/services/raiden/attributionRead';
import { ActionType, ProColumns, ProTable } from '@ant-design/pro-components';
import moment from 'moment';
import React, { useRef } from 'react';

const ContractVolumeProTable: React.FC = () => {
  const actionRef = useRef<ActionType>();
  const columns: ProColumns<API.ContractVolumeDto>[] = [
    {
      title: '合约代码',
      dataIndex: 'contract',
      search: false,
    },
    {
      title: '更新日期',
      dataIndex: 'orderDate',
      search: false,
      render: (_, row) => (row.orderDate ? moment(row.orderDate).format('YYYY-MM-DD HH:mm:ss') : '-'),
    },
    {
      title: '权重',
      dataIndex: 'weight',
      sorter: (a, b) => a.weight - b.weight, // 设置 sorter 函数
      search: false,
    },
    {
      title: '手数',
      dataIndex: 'totalVolume',
      sorter: (a, b) => a.totalVolume - b.totalVolume, // 设置 sorter 函数
      search: false,
    },
  ];
  const getPositionData = async () => {
    const result = await contractVolumeListUsingGet();
    if (result.status !== 0 || !Array.isArray(result.res)) {
      return { data: [], success: false };
    }
    return { data: result.res, success: true };
  };
  return (
    <>
      <ProTable<API.ContractVolumeDto>
        columns={columns}
        actionRef={actionRef}
        request={getPositionData}
        rowKey="contract"
        pagination={{
          pageSize: 100,
          onChange: (page) => console.log(page),
        }}
        dateFormatter="string"
        headerTitle="最新信号权重和手数"
        search={false}
      />
    </>
  );
};
export default ContractVolumeProTable;
