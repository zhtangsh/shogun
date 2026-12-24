declare namespace API {
  type StrategyPnlDto = {
    cumPnl: number;
    npv: number;
    pnl: number;
    strategyName: string;
    tradingDay: string;
    value: number;
  };

  type FutureNameCodePnlDto = {
    id: string;
    nameCode: string;
    pnl: number;
    recordDate: string;
    cumPnl: number;
  };

  type FutureNameCodeExposureDto = {
    id: string;
    nameCode: string;
    tradingDay: string;
    exposure: number;
  };

  type ContractVolumeDto = {
    contract: string;
    totalVolume: number;
    weight: number;
    orderDate?: string | number;
  };
}
