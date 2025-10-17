<template>
  <view class="page-content">
    <!-- 统计信息 -->
    <view class="stats-section">
      <view class="stat-item">
        <view class="stat-value">{{ deliveryCount }}</view>
        <view class="stat-label">累计投递</view>
        <view class="stat-unit">次</view>
      </view>
      <view class="stat-divider"></view>
      <view class="stat-item">
        <view class="stat-value">{{ totalPoints }}</view>
        <view class="stat-label">累计积分</view>
      </view>
    </view>

    <!-- 投诉与反馈按钮 -->
    <view class="feedback-section">
      <button class="feedback-btn" @click="handleFeedbackClick">
        投诉与反馈
      </button>
    </view>

    <!-- 记录列表标题 -->
    <view class="records-header">
      <text class="header-title">投递记录</text>
      <text class="records-count">共{{ deliveryRecords.length }}条记录</text>
    </view>

    <!-- 空状态 -->
    <view class="empty-state" v-if="deliveryRecords.length === 0">
      <view class="empty-icon">📦</view>
      <view class="empty-text">暂无投递记录</view>
    </view>

    <!-- 投递记录列表 -->
    <view class="delivery-records" v-else>
      <view v-for="record in deliveryRecords" :key="record.id" class="record-item">
        <view class="record-header">
          <view class="location-info">
            <text class="location-icon">📍</text>
            <text class="location-name">{{ record.location }}</text>
          </view>
          <view :class="['status-badge', record.status === '投递成功' ? 'success' : 'default']">
            {{ record.status }}
          </view>
        </view>

        <view class="record-time">{{ record.time }}</view>

        <view class="record-content">
          <view class="item-info">
            <view class="item-icon" :style="{ backgroundColor: getItemColor(record.itemName) }">
              <text class="icon-text">{{ getItemIcon(record.itemName) }}</text>
            </view>
            <view class="item-details">
              <text class="item-name">{{ record.itemName }}</text>
              <view class="item-stats">
                <text class="item-weight">重量: {{ record.weight }}kg</text>
                <text class="item-points">积分: {{ record.points }}</text>
              </view>
            </view>
          </view>

          <view class="record-actions">
            <button class="detail-btn" @click="handleViewDetail(record.id)">
              查看详情
            </button>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'MyDeliveryPage',
  props: {
    deliveryCount: {
      type: Number,
      default: 2
    },
    totalPoints: {
      type: Number,
      default: 17
    }
  },
  data() {
    return {
      deliveryRecords: [
        {
          id: 1,
          location: '东湖花园',
          status: '投递成功',
          time: '2025-09-10 14:57:11',
          itemName: '金属',
          weight: '0',
          points: '0',
          hasInfo: false
        },
        {
          id: 2,
          location: '东湖花园',
          status: '投递成功',
          time: '2025-09-10 14:53:59',
          itemName: '纸类',
          weight: '0.28',
          points: '17',
          hasInfo: true
        }
      ]
    }
  },
  methods: {
    getStatusClass(status) {
      return status === '投递成功' ? 'success' : 'default';
    },
    getItemIcon(itemName) {
      const iconMap = {
        '纸类': '📄',
        '金属': '🔶',
        '塑料': '♻️',
        '饮料瓶': '🍶',
        '纺织物': '👕',
        '有害垃圾': '⚠️'
      };
      return iconMap[itemName] || '📦';
    },
    getItemColor(itemName) {
      const colorMap = {
        '纸类': '#4CAF50',
        '金属': '#607D8B',
        '塑料': '#f08300',
        '饮料瓶': '#2196F3',
        '纺织物': '#9C27B0',
        '有害垃圾': '#F44336'
      };
      return colorMap[itemName] || '#9E9E9E';
    },
    handleFeedbackClick() {
      this.$emit('feedback-click');
    },
    handleViewDetail(recordId) {
      uni.navigateTo({
        url: `/recycleBox/DeliveryDetailPage?recordId=${recordId}`
      });
      this.$emit('view-detail', recordId);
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

/* 统计信息 */
.stats-section {
  display: flex;
  background-color: #fff;
  padding: 48rpx 0;
  margin-bottom: 24rpx;
}

.stat-item {
  flex: 1;
  text-align: center;
  position: relative;
}

.stat-value {
  font-size: 72rpx;
  font-weight: 600;
  color: #333;
  margin-bottom: 12rpx;
}

.stat-label {
  font-size: 26rpx;
  color: #666;
}

.stat-unit {
  font-size: 26rpx;
  color: #666;
  position: absolute;
  top: 12rpx;
  right: 25%;
}

.stat-divider {
  width: 1rpx;
  background-color: #eee;
  margin: 0 32rpx;
}

/* 反馈按钮 */
.feedback-section {
  padding: 0 32rpx;
  margin-bottom: 32rpx;
}

.feedback-btn {
  width: 100%;
  padding: 24rpx;
  background-color: #f08300;
  color: white;
  border: none;
  border-radius: 12rpx;
  font-size: 28rpx;
  font-weight: 500;
  transition: background-color 0.2s ease;
}

.feedback-btn:active {
  background-color: #e67700;
}

/* 记录列表标题 */
.records-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 32rpx 16rpx;
}

.header-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
}

.records-count {
  font-size: 24rpx;
  color: #999;
}

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 80rpx 32rpx;
}

.empty-icon {
  font-size: 80rpx;
  margin-bottom: 24rpx;
  opacity: 0.3;
}

.empty-text {
  font-size: 28rpx;
  color: #999;
}

/* 投递记录列表 */
.delivery-records {
  padding: 0 32rpx;
}

.record-item {
  background-color: #fff;
  border-radius: 12rpx;
  padding: 24rpx;
  margin-bottom: 16rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
}

.record-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12rpx;
}

.location-info {
  display: flex;
  align-items: center;
}

.location-icon {
  font-size: 20rpx;
  margin-right: 8rpx;
}

.location-name {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
}

.status-badge {
  padding: 6rpx 16rpx;
  border-radius: 16rpx;
  font-size: 22rpx;
  font-weight: 500;
}

.status-badge.success {
  background-color: #e8f5e8;
  color: #2e7d32;
}

.status-badge.default {
  background-color: #f5f5f5;
  color: #666;
}

.record-time {
  font-size: 22rpx;
  color: #999;
  margin-bottom: 20rpx;
}

.record-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.item-info {
  display: flex;
  align-items: center;
  flex: 1;
}

.item-icon {
  width: 56rpx;
  height: 56rpx;
  border-radius: 12rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16rpx;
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
  margin-bottom: 8rpx;
}

.item-stats {
  display: flex;
}

.item-weight,
.item-points {
  font-size: 24rpx;
  color: #666;
  margin-right: 24rpx;
}

.item-points {
  color: #f08300;
  font-weight: 500;
}

.record-actions {
  margin-left: 16rpx;
}

.detail-btn {
  padding: 12rpx 24rpx;
  background-color: #f5f5f5;
  color: #333;
  border: none;
  border-radius: 20rpx;
  font-size: 24rpx;
  transition: background-color 0.2s ease;
}

.detail-btn:active {
  background-color: #e0e0e0;
}
</style>