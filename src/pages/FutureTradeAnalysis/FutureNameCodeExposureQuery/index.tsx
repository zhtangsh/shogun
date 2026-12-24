import { gutter } from '@/config/font';
import { PageContainer, ProCard } from '@ant-design/pro-components';
import { Col, Row, Tabs } from 'antd';
import React from 'react';
import ContractVolumeProTable from './components/ContractVolumeProTable';
import FutureNameCodeExposureProTable from './components/FutureNameCodeExposureProTable';

const FutureNameCodeExposureQuery: React.FC = () => {
  const items = [
    {
      key: 'settlementExposure',
      label: '日终品种敞口',
      children: <FutureNameCodeExposureProTable />,
    },
    {
      key: 'contractVolume',
      label: '最新信号权重和手数',
      children: <ContractVolumeProTable />,
    },
  ];
  return (
    <>
      <PageContainer header={{ title: false }}>
        <Row gutter={gutter} justify="center">
          <Col span={24}>
            <ProCard>
              <Tabs defaultActiveKey="settlementExposure" items={items} />
            </ProCard>
          </Col>
        </Row>
      </PageContainer>
    </>
  );
};
export default FutureNameCodeExposureQuery;
