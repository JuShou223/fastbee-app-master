<template>
  <view class="page-content">
    <!-- 主要内容 -->
    <view class="main-content">
      <!-- 状态卡片 -->
      <view class="status-card">
        <view class="status-header">
          <view class="location-section">
            <view class="location-indicator"></view>
            <text class="location-name">{{ deliveryDetail.location }}</text>
          </view>
          <view class="status-badge success">
            <text class="status-text">{{ deliveryDetail.status }}</text>
          </view>
        </view>

        <view class="delivery-time">
          <text class="time-text">{{ deliveryDetail.time }}</text>
        </view>
      </view>

      <!-- 收益总览 -->
      <view class="earnings-overview">
        <view class="earnings-content">
          <view class="earnings-icon">
            <text class="coin-emoji">💰</text>
          </view>
          <view class="earnings-info">
            <text class="earnings-label">本次获得积分</text>
            <text class="earnings-value">{{ deliveryDetail.totalPoints }}</text>
          </view>
        </view>
        <view class="earnings-decoration">
          <view class="decoration-dot"></view>
          <view class="decoration-dot"></view>
          <view class="decoration-dot"></view>
        </view>
      </view>

      <view class="items-section">
        <view class="section-header">
          <text class="section-title">投递清单</text>
          <text class="items-count">共{{ deliveryDetail.items.length }}项</text>
        </view>

        <view class="items-list">
          <view v-for="(item, index) in deliveryDetail.items" :key="item.id" class="item-card">
            <view class="item-content">
              <view class="item-icon">
                <view class="icon-circle" :style="{ backgroundColor: item.bgColor }">
                  <text class="icon-text">{{ item.icon }}</text>
                </view>
              </view>

              <view class="item-details">
                <text class="item-name">{{ item.name }}</text>
                <view class="item-metrics">
                  <view class="metric-item">
                    <text class="metric-label">重量</text>
                    <text class="metric-value">{{ item.weight || '0' }}kg</text>
                  </view>
                  <view class="metric-item">
                    <text class="metric-label">积分</text>
                    <text class="metric-value points">{{ item.points || '0' }}</text>
                  </view>
                </view>
              </view>
            </view>

            <!-- 分隔线，最后一项不显示 -->
            <view v-if="index < deliveryDetail.items.length - 1" class="item-divider"></view>
          </view>
        </view>
      </view>

      <!-- 环保贡献 -->
      <view class="contribution-card">
        <view class="contribution-header">
          <view class="contribution-icon">
            <text class="leaf-icon">🌱</text>
          </view>
          <view class="contribution-info">
            <text class="contribution-title">环保贡献</text>
            <text class="contribution-desc">感谢您为地球环保做出的贡献</text>
          </view>
        </view>

        <view class="contribution-stats">
          <view class="stat-item">
            <text class="stat-value">{{ getTotalWeight() }}</text>
            <text class="stat-unit">kg</text>
            <text class="stat-label">回收重量</text>
          </view>
          <view class="stat-item">
            <text class="stat-value">{{ getCarbonReduction() }}</text>
            <text class="stat-unit">kg</text>
            <text class="stat-label">减少碳排放</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'DeliveryDetailPage',
  data() {
    return {
      recordId: 1,
      deliveryRecords: {
        1: {
          id: 1,
          location: '东湖花园',
          status: '投递成功',
          time: '2025-09-25 11:10:18',
          totalPoints: '0',
          items: [
            {
              id: 1,
              name: '纺织物',
              weight: '0',
              points: '0',
              icon: '👕',
              bgColor: '#9C27B0'
            },
            {
              id: 2,
              name: '金属',
              weight: '0',
              points: '0',
              icon: '🔶',
              bgColor: '#607D8B'
            },
            {
              id: 3,
              name: '塑料',
              weight: '0',
              points: '0',
              icon: '♻️',
              bgColor: '#f08300'
            },
            {
              id: 4,
              name: '有害垃圾',
              weight: '0',
              points: '0',
              icon: '⚠️',
              bgColor: '#F44336'
            }
          ]
        },
        2: {
          id: 2,
          location: '东湖花园',
          status: '投递成功',
          time: '2025-09-10 14:53:59',
          totalPoints: '17',
          items: [
            {
              id: 1,
              name: '纸类',
              weight: '0.28',
              points: '17',
              icon: '📄',
              bgColor: '#4CAF50'
            }
          ]
        }
      }
    }
  },
  computed: {
    deliveryDetail() {
      return this.deliveryRecords[this.recordId] || this.deliveryRecords[1];
    }
  },
  onLoad(options) {
    if (options.recordId) {
      this.recordId = parseInt(options.recordId);
    }
  },
  methods: {
    goBack() {
      uni.navigateBack({
        delta: 1
      });
    },
    getTotalWeight() {
      const total = this.deliveryDetail.items.reduce((sum, item) => {
        return sum + parseFloat(item.weight || 0);
      }, 0);
      return total.toFixed(2);
    },
    getCarbonReduction() {
      const totalWeight = this.getTotalWeight();
      return (totalWeight * 0.85).toFixed(2); // 假设每kg可回收物减少0.85kg碳排放
    }
  }
}
</script>

<style scoped>
.page-content {
  min-height: 100vh;
  background: linear-gradient(180deg, #f8fafb 0%, #f1f5f9 100%);
}

/* 顶部导航 */
.top-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 32rpx;
  background-color: #fff;
  border-bottom: 1rpx solid #eee;
}

.back-button {
  width: 64rpx;
  height: 64rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.back-icon {
  font-size: 48rpx;
  color: #333;
}

.title {
  font-size: 36rpx;
  font-weight: 600;
  color: #333;
}

.nav-placeholder {
  width: 64rpx;
  /* 占位，保持标题居中 */
}

/* 主要内容 */
.main-content {
  padding: 24rpx;
}

/* 状态卡片 */
.status-card {
  background: white;
  border-radius: 16rpx;
  padding: 32rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.status-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16rpx;
}

.location-section {
  display: flex;
  align-items: center;
}

.location-indicator {
  width: 6rpx;
  height: 32rpx;
  background-color: #f08300;
  border-radius: 3rpx;
  margin-right: 12rpx;
}

.location-name {
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
}

.status-badge {
  padding: 8rpx 20rpx;
  border-radius: 16rpx;
  font-size: 24rpx;
  font-weight: 500;
}

.status-badge.success {
  background-color: #e8f5e8;
  color: #2e7d32;
}

.delivery-time {
  margin-left: 54rpx;
}

.time-text {
  font-size: 24rpx;
  color: #999;
}

/* 收益总览 */
.earnings-overview {
  background: linear-gradient(135deg, #f08300, #ff9500);
  border-radius: 16rpx;
  padding: 32rpx;
  margin-bottom: 24rpx;
  color: white;
  position: relative;
  overflow: hidden;
}

.earnings-content {
  display: flex;
  align-items: center;
  position: relative;
  z-index: 2;
}

.earnings-icon {
  width: 56rpx;
  height: 56rpx;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
}

.coin-emoji {
  font-size: 28rpx;
}

.earnings-info {
  flex: 1;
}

.earnings-label {
  font-size: 24rpx;
  opacity: 0.9;
  display: block;
  margin-bottom: 8rpx;
}

.earnings-value {
  font-size: 48rpx;
  font-weight: 700;
  line-height: 1;
}

.earnings-decoration {
  position: absolute;
  top: 24rpx;
  right: 24rpx;
  display: flex;
  flex-direction: column;
}

.decoration-dot {
  width: 8rpx;
  height: 8rpx;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  margin-bottom: 8rpx;
}

/* 投递物品清单 */
.items-section {
  background: white;
  border-radius: 16rpx;
  padding: 32rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
}

.items-count {
  font-size: 24rpx;
  color: #999;
}

.items-list {
  /* 列表容器 */
}

.item-card {
  /* 每个物品项 */
}

.item-content {
  display: flex;
  align-items: center;
  padding: 20rpx 0;
}

.item-icon {
  margin-right: 20rpx;
}

.icon-circle {
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-text {
  font-size: 24rpx;
  color: white;
}

.item-details {
  flex: 1;
}

.item-name {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
  display: block;
  margin-bottom: 12rpx;
}

.item-metrics {
  display: flex;
}

.metric-item {
  display: flex;
  flex-direction: column;
  margin-right: 40rpx;
}

.metric-label {
  font-size: 20rpx;
  color: #999;
  margin-bottom: 4rpx;
}

.metric-value {
  font-size: 24rpx;
  color: #333;
  font-weight: 600;
}

.metric-value.points {
  color: #f08300;
}

.item-divider {
  height: 1rpx;
  background-color: #f0f0f0;
  margin: 0 20rpx;
}

/* 环保贡献卡片 */
.contribution-card {
  background: linear-gradient(135deg, #e8f5e8, #f1f8e9);
  border: 1rpx solid #4CAF50;
  border-radius: 16rpx;
  padding: 32rpx;
  margin-bottom: 24rpx;
}

.contribution-header {
  display: flex;
  align-items: center;
  margin-bottom: 24rpx;
}

.contribution-icon {
  width: 48rpx;
  height: 48rpx;
  background: rgba(76, 175, 80, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16rpx;
}

.leaf-icon {
  font-size: 24rpx;
}

.contribution-info {
  flex: 1;
}

.contribution-title {
  font-size: 28rpx;
  color: #2e7d32;
  font-weight: 600;
  display: block;
  margin-bottom: 4rpx;
}

.contribution-desc {
  font-size: 22rpx;
  color: #4caf50;
}

.contribution-stats {
  display: flex;
  justify-content: space-around;
  background: rgba(255, 255, 255, 0.7);
  border-radius: 12rpx;
  padding: 24rpx;
}

.stat-item {
  text-align: center;
  flex: 1;
}

.stat-value {
  font-size: 36rpx;
  font-weight: 700;
  color: #2e7d32;
  line-height: 1;
}

.stat-unit {
  font-size: 20rpx;
  color: #4caf50;
  margin-left: 4rpx;
}

.stat-label {
  font-size: 20rpx;
  color: #666;
  display: block;
  margin-top: 8rpx;
}
</style>