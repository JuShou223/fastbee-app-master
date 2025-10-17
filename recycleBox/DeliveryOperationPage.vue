<template>
  <view class="page-content">
    <!-- 主要内容区域 -->
    <view class="main-content">
      <!-- 状态指示器 -->
      <!-- <view class="status-indicator">
        <view class="status-icon">
          <text class="icon-box">📦</text>
        </view>
        <view class="status-text">箱门已打开</view>
        <view class="status-subtitle">请投入{{ selectedTypeInfo.name }}</view>
      </view> -->

      <!-- 实时重量显示 -->
      <!-- <view class="weight-display">
        <view class="weight-circle">
          <view class="weight-value">{{ deliveryWeight }}</view>
          <view class="weight-unit">kg</view>
        </view>
        <view class="weight-label">当前重量</view>
      </view> -->

      <!-- 投递信息 -->
      <view class="delivery-info">
        <view class="info-row">
          <text class="info-label">{{ selectedTypeInfo.name }}重量：</text>
          <text class="info-value">{{ deliveryWeight }} kg</text>
        </view>
        <view class="info-row">
          <text class="info-label">单价：</text>
          <text class="info-value">{{ selectedTypeInfo.price }}</text>
        </view>
        <view class="info-row">
          <text class="info-label">满溢度：</text>
          <text class="info-value">{{ overflow }}</text>
        </view>
        <view class="info-row">
          <text class="info-label">获得收益：</text>
          <text class="info-value highlight">{{ calculatedEarnings }} 元</text>
        </view>
        <!-- <view class="info-row">
          <text class="info-label">满溢度：</text>
          <text class="info-value highlight">{{ overflow }} </text>
        </view> -->
        <view class="info-note">
          (该数据仅作参考，以关门结算为准)
        </view>
      </view>

      <!-- 操作提示 -->
      <!-- <view class="operation-tips">
        <view class="tip-item">
          <text class="tip-number">1</text>
          <text class="tip-text">将物品投入对应箱门</text>
        </view>
        <view class="tip-item">
          <text class="tip-number">2</text>
          <text class="tip-text">确认投递完成</text>
        </view>
        <view class="tip-item">
          <text class="tip-number">3</text>
          <text class="tip-text">获得环保收益</text>
        </view>
      </view> -->
      <view style="color: #000;height: 600rpx;overflow: auto;">
        <view>收到消息</view>
        <view v-for="(item, index) in responseList" :key="index">
          {{ item }}
        </view>
      </view>
      <!-- 操作按钮 -->
      <!-- 操作按钮 -->
      <view class="action-buttons">
        <!-- <view class="continue-btn" @click="handleContinueDelivery">
          继续投递
        </view>
        <view class="complete-btn" @click="handleCompleteDelivery">
          投递完成
        </view> -->
      </view>
    </view>

  </view>
</template>

<script>
export default {
  name: 'DeliveryOperationPage',
  data() {
    return {
      responseList: [],
      pageHide: false,
      selectedType: '',
      deliveryWeight: 0,
      overflow: 0,
      typeInfoMap: {
        bottle: {
          name: '饮料瓶',
          price: '0.02元/kg',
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
    console.log('Received typeId:', options.typeId);
    this.selectedType = options.typeId
    this.mqttCallback()
  },
  onShow() {
    console.log('页面显示');
    this.pageHide = false;
  },
  onHide() {
    console.log('页面隐藏');
    this.pageHide = true;
  },
  methods: {
    // Mqtt回调处理
    mqttCallback() {
      if (!this.$mqttTool.client) {
        console.log('Mqtt未连接');
        return;
      }
      this.$mqttTool.client.on('message', (topic, message, buffer) => {
        if (this.pageHide) {
          return;
        }
        const textDecoder = new TextDecoder('utf-8');
        const jsonString = textDecoder.decode(message);

        // 将 JSON 字符串解析为 JavaScript 对象
        const jsonData = JSON.parse(jsonString);
        // this.responseList.push(jsonString);
        // console.log(jsonData);
        // console.log('接收到消息：', topic, message, jsonData);
        let topics = topic.split('/');
        let productId = topics[1];
        let deviceNum = topics[2];
        message = JSON.parse(message.toString());
        // if (!message) {
        //   return;
        // }
        this.responseList.unshift(JSON.stringify(jsonData, null, 2))
        this.responseList.unshift('内容')
        this.responseList.unshift(topic)
        this.responseList.unshift('主题')
        console.log('接收到【设备状态】主题22222：', topic);
        console.log('接收到【设备状态】内容22222：', jsonData);
        // if (jsonData.id === 'Lock_A') {
        //   uni.navigateTo({
        //     url: `/pagesA/home/device/DeliveryOperationPage`
        //   });
        // }
        if (topic === '/138/866597076065984/hwsDeviceProperty/get') {
          this.deliveryWeight = jsonData.value / 1000
          this.overflow = jsonData.overflow
          if (jsonData.close == '0') {
            uni.navigateTo({
              url: '/recycleBox/DeliveryCompletePage?typeId=' + jsonData.id + '&weight=' + jsonData.value + '&overflow=' + jsonData.overflow
            })
          }
        }
        if (topics[3] == 'status') {
          console.log('接收到【设备状态】主题22222：', topic);
          console.log('接收到【设备状态】内容22222：', message);
          // 更新列表中设备的状态
          // for (let i = 0; i < this.deviceList.length; i++) {
          //   if (this.deviceList[i].serialNumber == deviceNum) {
          //     this.deviceList[i].status = message.status;
          //     this.deviceList[i].isShadow = message.isShadow;
          //     this.deviceList[i].rssi = message.rssi;
          //     return;
          //   }
          // }
        }
      });
    },
    getTypeColor(type) {
      const colorMap = {
        bottle: '#2196F3',
        hazardous: '#8D6E63',
        paper: '#4CAF50',
        textile: '#9C27B0',
        metal: '#009688',
        plastic: '#f08300'
      };
      return colorMap[type] || '#4CAF50';
    },
    handleBack() {
      uni.navigateBack({
        delta: 1
      });
    },
    handleContinueDelivery() {
      console.log('继续投递');
      // 模拟重量增加
      this.deliveryWeight += 0.1;
    },
    handleCompleteDelivery() {
      console.log('投递完成');
      // this.$emit('complete');
      uni.redirectTo({
        url: '/recycleBox/DeliveryCompletePage?typeId=' + this.selectedType + '&weight=' + this.deliveryWeight
      });
    }
  }
}
</script>

<style scoped>
.page-content {
  min-height: 100vh;
  background: linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 50%, #bae6fd 100%);
  position: relative;
  overflow: hidden;
}

.page-content::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -50%;
  width: 150%;
  height: 150%;
  background: radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%);
  animation: rotate 20s linear infinite;
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

.main-content {
  padding: 60rpx 32rpx 120rpx;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  box-sizing: border-box;
  height: 100vh;
  z-index: 1;
}

.main-content > view {
  margin-bottom: 40rpx;
}

.main-content > view:last-child {
  margin-bottom: 0;
}

/* 状态指示器 */
.status-indicator {
  text-align: center;
  margin-bottom: 20rpx;
}

.status-icon {
  width: 80rpx;
  height: 80rpx;
  background: linear-gradient(135deg, #10b981, #059669);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16rpx;
  box-shadow: 0 8rpx 32rpx rgba(16, 185, 129, 0.3);
  animation: pulse 2s infinite;
}

@keyframes pulse {

  0%,
  100% {
    transform: scale(1);
  }

  50% {
    transform: scale(1.05);
  }
}

.icon-box {
  font-size: 36rpx;
}

.status-text {
  font-size: 32rpx;
  font-weight: 700;
  color: #065f46;
  margin-bottom: 8rpx;
}

.status-subtitle {
  font-size: 24rpx;
  color: #6b7280;
}

/* 重量显示 */
.weight-display {
  text-align: center;
  margin: 20rpx 0;
}

.weight-circle {
  width: 160rpx;
  height: 160rpx;
  background: linear-gradient(135deg, #ffffff, #f8fafc);
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16rpx;
  box-shadow:
    0 16rpx 48rpx rgba(0, 0, 0, 0.1),
    inset 0 1rpx 0 rgba(255, 255, 255, 0.5);
  border: 4rpx solid #e5e7eb;
  position: relative;
  overflow: hidden;
}

.weight-circle::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  animation: spin 3s linear infinite;
  opacity: 0.1;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.weight-value {
  font-size: 48rpx;
  font-weight: 800;
  color: #1f2937;
  line-height: 1;
  position: relative;
  z-index: 1;
}

.weight-unit {
  font-size: 20rpx;
  color: #6b7280;
  position: relative;
  z-index: 1;
}

.weight-label {
  font-size: 24rpx;
  color: #6b7280;
  font-weight: 500;
}

/* 投递信息卡片 */
/* 投递信息 */
.delivery-info {
  background-color: rgba(255, 255, 255, 0.9);
  border-radius: 32rpx;
  padding: 48rpx;
  width: 100%;
  max-width: 640rpx;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.1);
  box-sizing: border-box;
  margin-bottom: 80rpx;
}

.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24rpx;
  font-size: 32rpx;
}

.info-row:last-of-type {
  margin-bottom: 32rpx;
}

.info-label {
  color: #666;
  font-weight: 500;
}

.info-value {
  color: #333;
  font-weight: 600;
}

.info-value.highlight {
  color: #f08300;
  font-size: 36rpx;
}

.info-note {
  font-size: 24rpx;
  color: #999;
  text-align: center;
  font-style: italic;
}


/* 操作提示 */
.operation-tips {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 600rpx;
}

.tip-item {
  display: flex;
  align-items: center;
  padding: 20rpx 24rpx;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10rpx);
  border-radius: 16rpx;
  border: 1rpx solid rgba(255, 255, 255, 0.3);
  margin-bottom: 16rpx;
}

.tip-item:last-child {
  margin-bottom: 0;
}

.tip-item {
  display: flex;
  align-items: center;
  gap: 16rpx;
  padding: 20rpx 24rpx;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10rpx);
  border-radius: 16rpx;
  border: 1rpx solid rgba(255, 255, 255, 0.3);
}

.tip-number {
  width: 32rpx;
  height: 32rpx;
  background: #3b82f6;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18rpx;
  font-weight: 600;
  flex-shrink: 0;
  margin-right: 16rpx;
}

.tip-text {
  font-size: 24rpx;
  color: #374151;
}

/* 操作按钮 */
.action-buttons {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 640rpx;
}

.continue-btn,
.complete-btn {
  padding: 32rpx 64rpx;
  border-radius: 50rpx;
  font-size: 32rpx;
  font-weight: 600;
  text-align: center;
  transition: all 0.3s ease;
  margin-bottom: 32rpx;
}

.continue-btn {
  background: linear-gradient(135deg, #FFD700, #FFA500);
  color: white;
  box-shadow: 0 8rpx 24rpx rgba(255, 165, 0, 0.3);
}

.complete-btn {
  background-color: rgba(255, 255, 255, 0.9);
  color: #666;
  border: 4rpx solid rgba(255, 255, 255, 0.8);
}
</style>