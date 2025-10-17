<template>
  <view class="page-content">
    <!-- 头部卡片区域 -->
    <view class="header-card">
      <!-- 投递记录按钮 -->
      <view class="delivery-record-btn">
        <button class="record-btn" @click="handleDeliveryRecordClick">
          <text class="record-icon">📋</text>
          <text>投递记录</text>
        </button>
      </view>

      <!-- 积分统计 -->
      <view class="points-stats">
        <view class="stat-item">
          <view class="stat-icon pending">⏳</view>
          <view class="stat-content">
            <view class="stat-title">待入账积分</view>
            <view class="stat-value pending-value">{{ pendingPoints }}</view>
            <view class="stat-subtitle">24小时后到账</view>
          </view>
        </view>

        <view class="stat-divider"></view>

        <view class="stat-item" @click="handlePointsDetail">
          <view class="stat-icon current">💰</view>
          <view class="stat-content">
            <view class="stat-title">当前积分</view>
            <view class="stat-value current-value">{{ currentPoints }}</view>
            <view class="stat-subtitle">可立即兑换</view>
          </view>
          <view class="arrow-right">❯</view>
        </view>
      </view>
    </view>

    <!-- 兑换计算器 -->
    <view class="exchange-calculator">
      <view class="calculator-header">
        <text class="calculator-title">积分兑换</text>
        <view class="exchange-rate">
          <text class="rate-text">1积分 = ¥0.01</text>
        </view>
      </view>

      <view class="input-section">
        <view class="input-container">
          <input type="number" v-model="exchangeAmount" placeholder="输入兑换积分数量" class="exchange-input"
            @input="calculateAmount" />
          <view class="input-suffix">积分</view>
        </view>

        <view class="conversion-arrow">⇊</view>

        <view class="result-container">
          <view class="result-label">预计到账金额</view>
          <view class="result-amount">¥{{ calculatedMoney }}</view>
        </view>
      </view>

      <!-- 快捷选择 -->
      <view class="quick-select">
        <text class="quick-label">快捷选择：</text>
        <view class="quick-buttons">
          <view v-for="amount in quickAmounts" :key="amount" class="quick-btn"
            :class="{ active: exchangeAmount == amount }" @click="selectQuickAmount(amount)">
            {{ amount }}积分
          </view>
        </view>
      </view>
    </view>

    <!-- 兑换规则 -->
    <view class="rules-section">
      <view class="rules-header">
        <text class="rules-icon">📜</text>
        <text class="rules-title">兑换规则</text>
      </view>
      <view class="rules-list">
        <view class="rule-item">
          <view class="rule-dot"></view>
          <text class="rule-text">每次提现须满1元，单次最高20元</text>
        </view>
        <view class="rule-item">
          <view class="rule-dot"></view>
          <text class="rule-text">每日最多提现20次，累计不超过20元</text>
        </view>
        <view class="rule-item">
          <view class="rule-dot"></view>
          <text class="rule-text">待入账积分需24小时审核后可提现</text>
        </view>
        <view class="rule-item highlight">
          <view class="rule-dot warning"></view>
          <text class="rule-text">所有提现将在24小时内到账，请注意查收</text>
        </view>
      </view>
    </view>

    <!-- 支付方式选择 -->
    <view class="payment-section">
      <view class="payment-header">
        <text class="payment-title">选择到账方式</text>
      </view>

      <view class="payment-method">
        <view class="method-content">
          <view class="method-icon">
            <view class="wechat-logo">
              <text class="wechat-text">微</text>
            </view>
          </view>
          <view class="method-info">
            <text class="method-name">微信零钱</text>
            <text class="method-desc">安全快速到账</text>
          </view>
        </view>
        <view class="radio-button selected">
          <view class="radio-inner"></view>
        </view>
      </view>
    </view>

    <!-- 确认兑换按钮 -->
    <view class="action-section">
      <button class="exchange-btn" :class="{ disabled: !canExchange }" @click="handleExchange">
        <text class="btn-text">确认兑换</text>
        <text class="btn-amount" v-if="calculatedMoney > 0">¥{{ calculatedMoney }}</text>
      </button>
    </view>
  </view>
</template>

<script>
export default {
  name: 'MyPointsPage',
  props: {
    currentPoints: {
      type: Number,
      default: 0
    },
    pendingPoints: {
      type: Number,
      default: 17
    }
  },
  data() {
    return {
      exchangeAmount: '',
      quickAmounts: [100, 200, 500, 1000]
    }
  },
  computed: {
    calculatedMoney() {
      if (!this.exchangeAmount || this.exchangeAmount <= 0) {
        return '0.00';
      }
      return (this.exchangeAmount * 0.01).toFixed(2);
    },
    canExchange() {
      return this.exchangeAmount > 0 &&
        this.exchangeAmount <= this.currentPoints &&
        this.calculatedMoney >= 1;
    }
  },
  methods: {
    calculateAmount() {
      // 实时计算兑换金额
    },
    selectQuickAmount(amount) {
      this.exchangeAmount = amount;
    },
    handlePointsDetail() {
      // 查看积分详情
      // console.log('查看积分详情');
      uni.navigateTo({
        url: '/recycleBox/PointsDetailPage'
      });
    },
    handleDeliveryRecordClick() {
      // this.$emit('delivery-record-click');
      uni.navigateTo({
        url: '/recycleBox/MyDeliveryPage'
      });
    },
    handleExchange() {
      if (!this.canExchange) {
        if (this.exchangeAmount <= 0) {
          uni.showToast({
            title: '请输入有效的兑换积分数量',
            icon: 'none'
          });
        } else if (this.exchangeAmount > this.currentPoints) {
          uni.showToast({
            title: '兑换积分数量不能超过当前积分',
            icon: 'none'
          });
        } else if (this.calculatedMoney < 1) {
          uni.showToast({
            title: '兑换金额须满1元',
            icon: 'none'
          });
        }
        return;
      }

      console.log('兑换积分:', this.exchangeAmount, '兑换金额:', this.calculatedMoney);
      uni.showToast({
        title: `成功兑换${this.exchangeAmount}积分，将获得${this.calculatedMoney}元`,
        icon: 'success'
      });
      this.exchangeAmount = '';
    }
  }
}
</script>

<style scoped>
.page-content {
  min-height: 100vh;
  background: linear-gradient(180deg, #f8fafb 0%, #f1f5f9 100%);
  padding-bottom: 40rpx;
}

/* 头部卡片区域 */
.header-card {
  background: white;
  margin: 0 24rpx 24rpx;
  border-radius: 12rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
}

/* 投递记录按钮 */
.delivery-record-btn {
  padding: 24rpx 32rpx 0;
  display: flex;
  justify-content: flex-end;
}

.record-btn {
  display: flex;
  align-items: center;
  padding: 12rpx 24rpx;
  background: #f5f5f5;
  border: 1rpx solid #e0e0e0;
  border-radius: 20rpx;
  color: #333;
  font-size: 24rpx;
  font-weight: 500;
}

.record-icon {
  margin-right: 8rpx;
  font-size: 20rpx;
}

/* 积分统计 */
.points-stats {
  display: flex;
  padding: 32rpx;
  position: relative;
}

.stat-item {
  flex: 1;
  display: flex;
  align-items: center;
  color: #333;
  position: relative;
}

.stat-icon {
  width: 48rpx;
  height: 48rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20rpx;
  margin-right: 16rpx;
}

.stat-icon.pending {
  background: #fef3c7;
  border: 2rpx solid #f59e0b;
}

.stat-icon.current {
  background: #d1fae5;
  border: 2rpx solid #10b981;
}

.stat-content {
  flex: 1;
}

.stat-title {
  font-size: 22rpx;
  color: #666;
  margin-bottom: 8rpx;
}

.stat-value {
  font-size: 48rpx;
  font-weight: 700;
  line-height: 1;
  margin-bottom: 4rpx;
  color: #333;
}

.stat-subtitle {
  font-size: 18rpx;
  color: #999;
}

.stat-divider {
  width: 1rpx;
  background: #e5e7eb;
  margin: 0 24rpx;
  align-self: stretch;
}

.arrow-right {
  font-size: 24rpx;
  color: #999;
  margin-left: 16rpx;
}

/* 兑换计算器 */
.exchange-calculator {
  background: white;
  margin: 0 24rpx 24rpx;
  border-radius: 20rpx;
  padding: 32rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
}

.calculator-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32rpx;
}

.calculator-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #1f2937;
}

.exchange-rate {
  background: #f0f9ff;
  padding: 8rpx 16rpx;
  border-radius: 16rpx;
  border: 1rpx solid #0284c7;
}

.rate-text {
  font-size: 20rpx;
  color: #0284c7;
  font-weight: 600;
}

.input-section {
  margin-bottom: 32rpx;
}

.input-container {
  position: relative;
  background: #f8fafc;
  border-radius: 16rpx;
  border: 2rpx solid #e2e8f0;
  margin-bottom: 16rpx;
  transition: border-color 0.3s ease;
}

.input-container:focus-within {
  border-color: #f08300;
}

.exchange-input {
  width: 100%;
  padding: 20rpx 80rpx 20rpx 24rpx;
  font-size: 32rpx;
  color: #1f2937;
  background: transparent;
  border: none;
}

.exchange-input::placeholder {
  color: #9ca3af;
}

.input-suffix {
  position: absolute;
  right: 24rpx;
  top: 50%;
  transform: translateY(-50%);
  font-size: 24rpx;
  color: #6b7280;
}

.conversion-arrow {
  text-align: center;
  font-size: 24rpx;
  color: #9ca3af;
  margin: 8rpx 0;
}

.result-container {
  background: linear-gradient(135deg, #f08300, #ff9500);
  border-radius: 16rpx;
  padding: 24rpx;
  text-align: center;
  color: white;
}

.result-label {
  font-size: 22rpx;
  opacity: 0.9;
  margin-bottom: 8rpx;
}

.result-amount {
  font-size: 40rpx;
  font-weight: 700;
}

/* 快捷选择 */
.quick-select {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
}

.quick-label {
  font-size: 24rpx;
  color: #6b7280;
  margin-right: 16rpx;
}

.quick-buttons {
  display: flex;
  flex-wrap: wrap;
}

.quick-btn {
  padding: 8rpx 16rpx;
  background: #f1f5f9;
  border: 2rpx solid #e2e8f0;
  border-radius: 20rpx;
  font-size: 20rpx;
  color: #6b7280;
  margin-right: 12rpx;
  margin-bottom: 8rpx;
  transition: all 0.3s ease;
}

.quick-btn.active {
  background: #f08300;
  border-color: #f08300;
  color: white;
}

/* 兑换规则 */
.rules-section {
  background: white;
  margin: 0 24rpx 24rpx;
  border-radius: 20rpx;
  padding: 32rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
}

.rules-header {
  display: flex;
  align-items: center;
  margin-bottom: 24rpx;
}

.rules-icon {
  font-size: 24rpx;
  margin-right: 12rpx;
}

.rules-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #1f2937;
}

.rules-list {
  margin-left: 36rpx;
}

.rule-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 16rpx;
}

.rule-item:last-child {
  margin-bottom: 0;
}

.rule-dot {
  width: 8rpx;
  height: 8rpx;
  background: #9ca3af;
  border-radius: 50%;
  margin-right: 16rpx;
  margin-top: 10rpx;
  flex-shrink: 0;
}

.rule-item.highlight .rule-dot.warning {
  background: #ef4444;
}

.rule-text {
  font-size: 24rpx;
  color: #6b7280;
  line-height: 1.6;
}

.rule-item.highlight .rule-text {
  color: #ef4444;
  font-weight: 500;
}

/* 支付方式 */
.payment-section {
  background: white;
  margin: 0 24rpx 24rpx;
  border-radius: 20rpx;
  padding: 32rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
}

.payment-header {
  margin-bottom: 24rpx;
}

.payment-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #1f2937;
}

.payment-method {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx;
  background: #f8fafc;
  border-radius: 16rpx;
  border: 2rpx solid #e2e8f0;
}

.method-content {
  display: flex;
  align-items: center;
}

.method-icon {
  margin-right: 16rpx;
}

.wechat-logo {
  width: 48rpx;
  height: 48rpx;
  background: #07c160;
  border-radius: 12rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.wechat-text {
  color: white;
  font-size: 24rpx;
  font-weight: 600;
}

.method-info {
  display: flex;
  flex-direction: column;
}

.method-name {
  font-size: 28rpx;
  color: #1f2937;
  font-weight: 500;
  margin-bottom: 4rpx;
}

.method-desc {
  font-size: 20rpx;
  color: #9ca3af;
}

.radio-button {
  width: 32rpx;
  height: 32rpx;
  border: 3rpx solid #d1d5db;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.radio-button.selected {
  border-color: #f08300;
  background: #f08300;
}

.radio-inner {
  width: 12rpx;
  height: 12rpx;
  background: white;
  border-radius: 50%;
  opacity: 0;
}

.radio-button.selected .radio-inner {
  opacity: 1;
}

/* 确认兑换按钮 */
.action-section {
  padding: 0 24rpx;
}

.exchange-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24rpx;
  background: linear-gradient(135deg, #f08300, #ff9500);
  border: none;
  border-radius: 20rpx;
  color: white;
  font-weight: 600;
  box-shadow: 0 8rpx 32rpx rgba(240, 131, 0, 0.3);
  transition: all 0.3s ease;
}

.exchange-btn:active {
  transform: scale(0.98);
}

.exchange-btn.disabled {
  background: #e5e7eb;
  color: #9ca3af;
  box-shadow: none;
}

.btn-text {
  font-size: 32rpx;
  margin-right: 8rpx;
}

.btn-amount {
  font-size: 24rpx;
  opacity: 0.9;
}
</style>