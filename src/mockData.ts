import { ChargingStation, DailyMetric, AnomalyReason } from './types';

export const dailyMetrics: DailyMetric[] = [
  { time: '04-11', rate: 94.2 },
  { time: '04-12', rate: 95.8 },
  { time: '04-13', rate: 93.5 },
  { time: '04-14', rate: 96.1 },
  { time: '04-15', rate: 95.1 },
  { time: '04-16', rate: 94.5 },
  { time: '04-17', rate: 95.2 },
  { time: '04-18', rate: 94.8 },
];

export const anomalyReasons: AnomalyReason[] = [
  { name: '计费中心请求失败', value: 34, color: '#3B82F6' },
  { name: 'DCDC模块故障', value: 21, color: '#10B981' },
  { name: '设备无反应/启动', value: 11, color: '#FBBF24' },
  { name: '主机与终端通讯失败', value: 9, color: '#EF4444' },
];

export const stations: ChargingStation[] = [
  {
    id: '1',
    name: '安托山充电站',
    region: '广东',
    successRate: 78.2,
    abnormalOrders: 66,
    totalOrders: 120,
    address: '广东省深圳市南山区/安托山站/充电主机(1)',
    details: [
      { id: 'u1', name: '充电枪(1)', sn: 'E50000NQ01', successRate: 75.3, abnormalOrders: 15, mainReason: '计费模型请求失败, DCDC模块故障', address: '广东省深圳市南山区/安托山站/充电主机(1)' },
      { id: 'u2', name: '充电枪(2)', sn: 'E50000NQ02', successRate: 79.6, abnormalOrders: 12, mainReason: '主机与终端通讯失败', address: '广东省深圳市南山区/安托山站/充电主机(1)' },
      { id: 'u3', name: '充电枪(3)', sn: 'E50000NQ03', successRate: 81.3, abnormalOrders: 11, mainReason: '主机与终端通讯失败', address: '广东省深圳市南山区/安托山站/充电主机(1)' },
      { id: 'u4', name: '充电枪(4)', sn: 'E50000NQ04', successRate: 81.9, abnormalOrders: 8, mainReason: 'DCDC模块故障', address: '广东省深圳市南山区/安托山站/充电主机(1)' },
      { id: 'u5', name: '充电枪(5)', sn: 'E50000NQ05', successRate: 81.8, abnormalOrders: 7, mainReason: 'DCDC模块故障', address: '广东省深圳市南山区/安托山站/充电主机(1)' },
    ]
  },
  {
    id: '2',
    name: '中山公园充电站',
    region: '广东',
    successRate: 82.5,
    abnormalOrders: 42,
    totalOrders: 200,
    address: '广东省深圳市南山区/中山公园站',
    details: []
  },
  {
    id: '3',
    name: '坂田基地充电站',
    region: '广东',
    successRate: 84.1,
    abnormalOrders: 38,
    totalOrders: 150,
    address: '广东省深圳市龙岗区/坂田基地',
    details: []
  }
];
