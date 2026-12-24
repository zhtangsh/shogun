function SettlementExposureTable() {
  const dateAsParameter = (date) => String(Date.parse(date));
  const fetchRows = async (params) => {
    const url = window.API.BACKEND_URL + '/api/v1/future/ctp/nameCodeExposure/list';
    const query = params.tradingDay ? { recordDate: params.tradingDay } : {};
    const result = await (0, n(80854).request)(url, { method: 'GET', params: query });
    if (result.status !== 0 || !Array.isArray(result.res)) {
      return { data: [], success: false };
    }
    const data = [...result.res].sort((a, b) => a.nameCode.localeCompare(b.nameCode));
    return { data, success: true };
  };
  return (0, u.jsx)(L.Z, {
    columns: [
      { title: '品种代码', dataIndex: 'nameCode', search: false },
      {
        title: '交易日',
        dataIndex: 'tradingDay',
        valueType: 'date',
        initialValue: W()().format('YYYY-MM-DD'),
        search: { transform: dateAsParameter },
      },
      { title: '品种敞口', dataIndex: 'exposure', sorter: (a, b) => a.exposure - b.exposure, search: false },
    ],
    request: fetchRows,
    rowKey: 'id',
    pagination: { pageSize: 100 },
    dateFormatter: 'string',
    headerTitle: '日终品种敞口',
  });
}
