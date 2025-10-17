<template>
  <view class="page-content">
    <!-- 主要内容区域 -->
    <view class="main-content">
      <!-- 投递详情信息 -->
      <view class="delivery-details">
        <view class="category-title">{{ selectedTypeInfo.name }}</view>

        <view class="detail-row">
          <text class="detail-label">单价：</text>
          <text class="detail-value">{{ selectedTypeInfo.price }}</text>
        </view>

        <view class="detail-row">
          <text class="detail-label">投递物品重量：</text>
          <text class="detail-value">{{ deliveryWeight }} kg</text>
        </view>
        <view class="detail-row">
          <text class="detail-label">满溢度：</text>
          <text class="detail-value">{{ overflow }}</text>
        </view>
        <view class="detail-row">
          <text class="detail-label">获得收益：</text>
          <text class="detail-value">{{ calculatedEarnings }} 元</text>
        </view>
      </view>

      <!-- 收益总结 -->
      <view class="earnings-summary">
        <view class="earnings-text">此次投递获得收益：{{ calculatedEarnings }} 元</view>
      </view>

      <!-- 返回首页按钮 -->
      <view class="action-button">
        <view class="home-btn" @click="handleReturnHome">
          返回首页
        </view>
        <!-- <view class="complete-btn" @click="goBack">
          回收其他物品
        </view> -->
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'DeliveryCompletePage',
  data() {
    return {
      deliveryWeight: '',
      selectedType: '', // 默认类型
      overflow: 0,
      typeInfoMap: {
        bottle: {
          name: '饮料瓶',
          price: '0.02元/个',
          unitPrice: 0.02,
          unit: '个'
        },
        hazardous: {
          name: '有害垃圾',
          price: '0.00元/kg',
          unitPrice: 0.00,
          unit: 'kg'
        },
        paper: {
          name: '纸类',
          price: '0.60元/kg',
          unitPrice: 0.60,
          unit: 'kg'
        },
        textile: {
          name: '纺织物',
          price: '0.20元/kg',
          unitPrice: 0.20,
          unit: 'kg'
        },
        metal: {
          name: '金属',
          price: '0.30元/kg',
          unitPrice: 0.30,
          unit: 'kg'
        },
        plastic: {
          name: '塑料',
          price: '0.20元/kg',
          unitPrice: 0.20,
          unit: 'kg'
        }
      }
    }
  },
  computed: {
    selectedTypeInfo() {
      return this.typeInfoMap[this.selectedType] || this.typeInfoMap.paper;
    },
    calculatedEarnings() {
      const earnings = this.deliveryWeight * this.selectedTypeInfo.unitPrice;
      return earnings.toFixed(2);
    }
  },
  onLoad(options) {
    console.log(options);
    if (options.typeId) {
      this.selectedType = options.typeId;
    }
    if (options.weight) {
      this.deliveryWeight = +(options.weight) / 1000;
    }
    if (options.overflow) {
      this.overflow = options.overflow;
    }
  },
  methods: {
    handleReturnHome() {
      // 在uniapp中，也可以使用以下方式跳转
      uni.reLaunch({
        url: '/pages/tabBar/home/index'
      });
    },
    goBack() {
      // 在uniapp中，使用uni.navigateBack()返回上一页
      uni.navigateBack({
        delta: 1,
      });
    },
  }
}
</script>

<style scoped>
.page-content {
  min-height: 100vh;
  background: linear-gradient(180deg, #E3F2FD 0%, #BBDEFB 50%, #90CAF9 100%);
  position: relative;
}

/* 状态栏 */
.status-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16rpx 32rpx;
  background-color: rgba(255, 255, 255, 0.9);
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
  background-color: rgba(255, 255, 255, 0.9);
  border-bottom: 2rpx solid rgba(238, 238, 238, 0.5);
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

/* 主要内容区域 */
.main-content {
  padding: 64rpx 48rpx;
  display: flex;
  flex-direction: column;
  gap: 64rpx;
}

/* 投递详情信息 */
.delivery-details {
  background-color: rgba(255, 255, 255, 0.9);
  border-radius: 32rpx;
  padding: 48rpx;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.1);
}

.category-title {
  font-size: 40rpx;
  font-weight: 600;
  color: #333;
  margin-bottom: 40rpx;
  text-align: left;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32rpx;
  font-size: 32rpx;
}

.detail-row:last-child {
  margin-bottom: 0;
}

.detail-label {
  color: #666;
  font-weight: 500;
}

.detail-value {
  color: #333;
  font-weight: 600;
}

/* 收益总结 */
.earnings-summary {
  text-align: center;
  padding: 40rpx;
}

.earnings-text {
  font-size: 36rpx;
  font-weight: 600;
  color: #333;
  background-color: rgba(255, 255, 255, 0.8);
  padding: 32rpx 48rpx;
  border-radius: 24rpx;
  display: inline-block;
}

/* 返回首页按钮 */
.action-button {
  display: flex;
  flex-direction: column;
  margin-top: 40rpx;
}

.complete-btn,
.home-btn {
  padding: 32rpx 64rpx;
  border: none;
  border-radius: 50rpx;
  box-sizing: border-box;
  font-size: 32rpx;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  background: linear-gradient(135deg, #FFD700, #FFA500);
  color: white;
  text-align: center;
}

.home-btn:active {
  transform: translateY(-4rpx);
  box-shadow: 0 12rpx 32rpx rgba(255, 165, 0, 0.4);
}

.complete-btn {
  margin-top: 32rpx;
  background: rgba(255, 255, 255, 0.9);
  color: #666;
  border: 4rpx solid rgba(255, 255, 255, 0.8);
}
</style>