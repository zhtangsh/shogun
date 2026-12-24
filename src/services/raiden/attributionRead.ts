import { request } from '@umijs/max';

const backend = () => window.API.BACKEND_URL;

export function strategyPnlUsingGet(params: { valueMethod: '总市值' | '策略市值' }) {
  return request<API.CommonResponse<API.StrategyPnlDto[]>>(
    `${backend()}/api/v1/future/ctp/strategy/pnl`,
    { method: 'GET', params },
  );
}

export function nameCodePnlUsingGet(params: { recordDate?: string | number }) {
  return request<API.CommonResponse<API.FutureNameCodePnlDto[]>>(
    `${backend()}/api/v1/future/ctp/nameCodePnl/list`,
    { method: 'GET', params },
  );
}

export function nameCodeExposureUsingGet(params: { recordDate?: string }) {
  return request<API.CommonResponse<API.FutureNameCodeExposureDto[]>>(
    `${backend()}/api/v1/future/ctp/nameCodeExposure/list`,
    { method: 'GET', params },
  );
}

export function contractVolumeListUsingGet() {
  return request<API.CommonResponse<API.ContractVolumeDto[]>>(
    `${backend()}/api/v1/future/risk/contractVolumeList`,
    { method: 'GET' },
  );
}
