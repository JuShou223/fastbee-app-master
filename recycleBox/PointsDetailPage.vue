<template>
  <view class="page-content">

    <!-- 积分记录列表 -->
    <scroll-view class="points-list" scroll-y="true">
      <view v-for="record in pointsRecords" :key="record.id" class="points-item">
        <view class="points-info">
          <view class="points-type">{{ record.type }}</view>
          <view class="points-time">{{ record.time }}</view>
        </view>
        <view class="points-amount" :class="{ positive: record.amount > 0, negative: record.amount < 0 }">
          {{ record.amount > 0 ? '+' : '' }}{{ record.amount }}积分
        </view>
      </view>
    </scroll-view>

    <!-- 没有更多数据提示 -->
    <view class="no-more-data">
      <view class="divider-line"></view>
      <text class="no-more-text">没有更多数据了</text>
      <view class="divider-line"></view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'PointsDetailPage',
  data() {
    return {
      pointsRecords: [
        {
          id: 1,
          type: '投递',
          time: '2025-09-11 15:10:18',
          amount: 0
        },
        {
          id: 2,
          type: '投递',
          time: '2025-09-10 15:01:55',
          amount: 0
        },
        {
          id: 3,
          type: '投递',
          time: '2025-09-10 14:55:04',
          amount: 17
        }
      ]
    }
  },
  methods: {
    goBack() {
      uni.navigateBack();
    },
    showFilter() {
      uni.showToast({
        title: '筛选功能开发中',
        icon: 'none'
      });
    }
  }
}
</script>

<style scoped>
.page-content {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 40rpx;
}

/* 状态栏 */
.status-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16rpx 32rpx;
  background-color: #fff;
  font-size: 28rpx;
  font-weight: 600;
}

.status-icons {
  display: flex;
  gap: 16rpx;
}

.signal,
.battery {
  font-size: 24rpx;
}

/* 顶部导航 */
.top-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 32rpx;
  background-color: #fff;
  border-bottom: 2rpx solid #eee;
}

.back-button {
  width: 64rpx;
  height: 64rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 48rpx;
  color: #333;
}

.title {
  font-size: 36rpx;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.nav-icons {
  display: flex;
  gap: 24rpx;
}

.nav-icon {
  font-size: 32rpx;
  color: #666;
}

/* 筛选按钮 */
.filter-section {
  display: flex;
  justify-content: flex-end;
  padding: 32rpx 40rpx 16rpx;
  background-color: #f5f5f5;
}

.filter-button {
  display: flex;
  align-items: center;
  gap: 8rpx;
  padding: 16rpx 32rpx;
  background-color: #fff;
  border-radius: 40rpx;
  border: 2rpx solid #ddd;
  cursor: pointer;
  font-size: 28rpx;
  color: #666;
  transition: all 0.2s ease;
}

.filter-button:active {
  background-color: #f8f8f8;
  border-color: #ccc;
}

.filter-icon {
  font-size: 24rpx;
}

/* 积分记录列表 */
.points-list {
  background-color: #fff;
  margin: 16rpx 0;
  height: 70vh;
}

.points-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 40rpx;
  border-bottom: 2rpx solid #f0f0f0;
  transition: background-color 0.2s ease;
}

.points-item:active {
  background-color: #f8f8f8;
}

.points-item:last-child {
  border-bottom: none;
}

.points-info {
  flex: 1;
}

.points-type {
  font-size: 32rpx;
  font-weight: 500;
  color: #333;
  margin-bottom: 8rpx;
}

.points-time {
  font-size: 28rpx;
  color: #999;
}

.points-amount {
  font-size: 32rpx;
  font-weight: 600;
  text-align: right;
}

.points-amount.positive {
  color: #00C851;
}

.points-amount.negative {
  color: #FF3B30;
}

.points-amount:not(.positive):not(.negative) {
  color: #666;
}

/* 没有更多数据提示 */
.no-more-data {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 80rpx 40rpx;
  gap: 32rpx;
}

.divider-line {
  flex: 1;
  height: 2rpx;
  background-color: #ddd;
}

.no-more-text {
  font-size: 28rpx;
  color: #999;
  white-space: nowrap;
}
</style>