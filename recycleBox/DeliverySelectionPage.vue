<template>
  <view class="page-content">
    <!-- 投递类型网格 -->
    <view class="delivery-grid">
      <view v-for="item in deliveryTypesShow" :key="item.id" class="delivery-item" @click="selectDeliveryType(item)">
        <view class="delivery-card" :style="{ backgroundColor: item.bgColor }">
          <view class="item-name">{{ item.garbageName }}</view>
          <view class="item-icon">
            <text :class="['iconfont', 'type-icon', item.icon]"></text>
            <!-- <image :src="item.icon" :alt="item.name" /> -->
          </view>
          <view class="item-info">
            <view class="capacity-info">
              <text class="capacity-icon">📦</text>
              <text class="capacity-text">已装 {{ item.overflow }}%</text>
            </view>
            <view class="price-info">{{ item.price }} 积分 / kg</view>
          </view>
        </view>
      </view>
    </view>
    <view style="color: #000;">
      <view>收到消息</view>
      <view v-for="(item, index) in responseList" :key="index">
        {{ item }}
      </view>
    </view>
  </view>
</template>

<script>
import { serviceInvoke } from '@/apis/modules/runtime.js';
import { listDeviceShort, listDevice } from '@/apis/modules/hws.js'
export default {
  name: 'DeliverySelectionPage',
  data() {
    return {
      responseList: [],
      pageHide: false,
      deliveryTypesShow: [],
      deliveryTypes: [
        {
          type: '2',
          id: 'bottle',
          name: '饮料瓶',
          price: '0.02元/个',
          capacity: 3,
          bgColor: '#E3F2FD',
          icon: 'icon-kehuishouwu-bolilei'
        },
        {
          type: '6',
          id: 'hazardous',
          name: '有害垃圾',
          price: '0.00元/kg',
          capacity: 3,
          bgColor: '#EFEBE9',
          icon: 'icon-youhailaji-xudianchi'
        },
        {
          type: '1',
          id: 'paper',
          name: '纸类',
          price: '0.60元/kg',
          capacity: 22,
          bgColor: '#E8F5E8',
          icon: 'icon-kehuishouwu-feizhilei'
        },
        {
          type: '3',
          id: 'textile',
          name: '纺织物',
          price: '0.20元/kg',
          capacity: 29,
          bgColor: '#F3E5F5',
          icon: 'icon-kehuishouwu-zhiwulei'
        },
        {
          type: '4',
          id: 'metal',
          name: '金属',
          price: '0.30元/kg',
          capacity: 29,
          bgColor: '#E0F2F1',
          icon: 'icon-kehuishouwu-jinshulei'
        },
        {
          type: '5',
          id: 'plastic',
          name: '塑料',
          price: '0.20元/kg',
          capacity: 29,
          bgColor: '#FFF3E0',
          icon: 'icon-kehuishouwu-suliaolei'
        }
      ]
    }
  },
  onLoad() {
    listDeviceShort().then(res => {
      console.log('查询价格配置：', res);
      this.deliveryTypesShow = res.map(item => {
        const obj = this.deliveryTypes.find(item2 => item2.type == item.type) || {};
        return {
          ...obj,
          ...item,
          type: item.type + ''
        }
      })
      listDevice({ deviceNum: '866597076065984' }).then((res2) => {
        this.deliveryTypesShow = this.deliveryTypesShow.map(item => {
          const obj = res2.find(item2 => item2.type == item.type) || {};
          return {
            ...item,
            type: item.type + '',
            overflow: obj.overflow ? ((2000 - obj.overflow) / 2000) * 100 : 0
          }
        })
      })
      // console.log(this.deliveryTypesShow);
    })

    let curPages = getCurrentPages();
    console.log(curPages);
    console.log('投递选择页面加载', this.profile);
    if (this.profile == null) {
      this.getProfileInfo();
    }
    this.connectMqtt();
    setTimeout(() => {
      this.mqttSubscribe();
    }, 2000);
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
    sendMsg(type) {
      // console.log('发送消息');
      // this.$mqttTool.publish(
      // 	'/138/D1S7XSA5914U/ntp/post',
      // 	`{
      // 		"temperature": "18.5"
      // 	}`,
      // 	'温度上报',
      // );
      serviceInvoke(
        {
          "serialNumber": "866597076065984",
          "productId": "138",
          "identifier": "temperature",
          "remoteCommand": {
            "type": type,
            "command": "12"
          },
          "userId": this.profile.userId
        }
      ).then(res => {
        this.response = JSON.stringify(res);
        console.log('发送消息结果：', res);
      })
    },
    // 连接Mqtt消息服务器
    async connectMqtt() {
      if (this.$mqttTool.client == null) {
        await this.$mqttTool.connect(this.vuex_token);
      }
      this.mqttCallback();
      // this.getDatas();
    },
    // Mqtt回调处理
    mqttCallback() {
      this.$mqttTool.client.on('message', (topic, message, buffer) => {
        if (this.pageHide) {
          return;
        }
        const textDecoder = new TextDecoder('utf-8');
        const jsonString = textDecoder.decode(message);

        // 将 JSON 字符串解析为 JavaScript 对象
        const jsonData = JSON.parse(jsonString);
        // this.responseList.push(jsonString);
        console.log(jsonData);
        console.log('接收到消息-----：', topic, jsonData);
        let topics = topic.split('/');
        let productId = topics[1];
        let deviceNum = topics[2];
        // message = JSON.parse(message.toString());
        // if (!message) {
        //   return;
        // }
        if (jsonData.id === 'Lock_A') {
          if (jsonData.value == '1') {
            uni.navigateTo({
              url: `/recycleBox/DeliveryOperationPage?typeId=${this.clickTypeId}`
              // url: `/recycleBox/DeliveryOperationPage`
            });
          }
        }
        this.responseList.unshift(JSON.stringify(jsonData, null, 2))
        this.responseList.unshift('内容')
        this.responseList.unshift(topic)
        this.responseList.unshift('主题')

        if (topics[3] == 'status') {
          console.log('接收到【设备状态】主题：', topic);
          console.log('接收到【设备状态】内容：', message);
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
    // 订阅消息
    mqttSubscribe(list) {
      // 订阅当前页面设备状态和实时监测
      let topics = [
        '/138/866597076065984/device/status/post',
        '/138/866597076065984/admindevice/status/post',
        '/138/866597076065984/ws/service',
        '/138/866597076065984/hwsDeviceProperty/get'
      ];
      // for (let i = 0; i < list.length; i++) {
      // 	let topicStatus = '/' + list[i].productId + '/' + list[i].serialNumber + '/status/post';
      // 	topics.push(topicStatus);
      // }
      this.$mqttTool.subscribe(topics);
    },
    getProfileInfo() {
      // 调用用户信息接口
      this.$api.common.getProfile().then(res => {
        //存储用户信息,TODO 需要调用一次，不然其他页面调用返回空
        uni.$u.vuex('profile', res.data);
        this.profile;
      }).catch(err => {
        this.$u.toast(err.msg);
      });
    },
    selectDeliveryType(item) {
      // if (typeId === 'bottle') {
      this.clickTypeId = item.id;
      this.sendMsg(item.type);
      // } else {
      //   uni.navigateTo({
      //     url: `/recycleBox/DeliveryOperationPage?typeId=${typeId}`
      //   });
      // }
    }
  }
}
</script>


<style scoped>
/* 投递选择页面 - 基于原有结构优化 */
.type-icon {
  font-size: 80rpx;
  color: var(--accent-color);
  /* 小程序不支持 filter: drop-shadow，改用 box-shadow */
  text-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
}

.page-content {
  min-height: 100vh;
  background: linear-gradient(180deg, #f8fafb 0%, #f1f5f9 100%);
  padding: 0;
}

/* 投递类型网格 */
.delivery-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
  padding: 24rpx;
  max-width: 750rpx;
  margin: 0 auto;
}

.delivery-item {
  display: flex;
  flex-direction: column;
  /* cursor: pointer; 小程序不支持，去掉 */
  transition: all 0.3s ease;
  min-width: 0;
}

.delivery-item:active {
  transform: scale(0.96);
}

.delivery-card {
  width: 100%;
  min-height: 280rpx;
  border-radius: 20rpx;
  padding: 24rpx 20rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  position: relative;
  overflow: hidden;
  background: #ffffff;
  box-shadow:
    0 4rpx 16rpx rgba(0, 0, 0, 0.06),
    0 1rpx 4rpx rgba(0, 0, 0, 0.04);
  border: 1rpx solid #e2e8f0;
  transition: all 0.3s ease;
  box-sizing: border-box;
}

/* 小程序不支持 :hover，保留 :active 效果 */
.delivery-card:active {
  transform: translateY(-4rpx);
  box-shadow:
    0 8rpx 32rpx rgba(0, 0, 0, 0.12),
    0 4rpx 8rpx rgba(0, 0, 0, 0.06);
}

/* 顶部装饰条 */
.delivery-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4rpx;
  background: var(--accent-color);
  border-radius: 20rpx 20rpx 0 0;
}

/* 不同类型的配色 */
.delivery-item:nth-child(1) .delivery-card {
  --accent-color: #2196F3;
}

.delivery-item:nth-child(2) .delivery-card {
  --accent-color: #8D6E63;
}

.delivery-item:nth-child(3) .delivery-card {
  --accent-color: #4CAF50;
}

.delivery-item:nth-child(4) .delivery-card {
  --accent-color: #9C27B0;
}

.delivery-item:nth-child(5) .delivery-card {
  --accent-color: #009688;
}

.delivery-item:nth-child(6) .delivery-card {
  --accent-color: #f08300;
}

.item-name {
  font-size: 28rpx;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 16rpx;
  line-height: 1.2;
  word-break: keep-all;
}

.item-icon {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #ffffff, var(--accent-color));
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20rpx;
  transition: all 0.3s ease;
}

/* 小程序不支持 :hover，替换为 :active */
.delivery-item:active .item-icon {
  transform: scale(1.05);
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.2);
}

.item-info {
  width: 100%;
  display: flex;
  flex-direction: column;
  margin-top: auto;
}

.capacity-info {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20rpx;
  color: #64748b;
  background: #f8fafc;
  padding: 6rpx 12rpx;
  border-radius: 16rpx;
  border: 1rpx solid #e2e8f0;
  position: relative;
  overflow: hidden;
  margin-bottom: 20rpx;
}

.capacity-info::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.05);
  transition: width 0.3s ease;
}

/* 容量进度条 */
.delivery-item:nth-child(1) .capacity-info::before {
  width: 3%;
}

.delivery-item:nth-child(2) .capacity-info::before {
  width: 3%;
}

.delivery-item:nth-child(3) .capacity-info::before {
  width: 22%;
}

.delivery-item:nth-child(4) .capacity-info::before {
  width: 29%;
}

.delivery-item:nth-child(5) .capacity-info::before {
  width: 29%;
}

.delivery-item:nth-child(6) .capacity-info::before {
  width: 29%;
}

.capacity-icon {
  font-size: 18rpx;
  position: relative;
  z-index: 1;
}

.capacity-text {
  font-weight: 500;
  position: relative;
  z-index: 1;
}

.price-info {
  font-size: 24rpx;
  font-weight: 700;
  color: var(--accent-color);
  background: rgba(0, 0, 0, 0.02);
  padding: 8rpx 16rpx;
  border-radius: 16rpx;
  border: 1rpx solid rgba(0, 0, 0, 0.08);
  white-space: nowrap;
}

/* 入场动画 */
.delivery-card {
  animation: slideInUp 0.5s ease forwards;
  opacity: 0;
  transform: translateY(20rpx);
}

.delivery-item:nth-child(1) .delivery-card {
  animation-delay: 0.1s;
}

.delivery-item:nth-child(2) .delivery-card {
  animation-delay: 0.15s;
}

.delivery-item:nth-child(3) .delivery-card {
  animation-delay: 0.2s;
}

.delivery-item:nth-child(4) .delivery-card {
  animation-delay: 0.25s;
}

.delivery-item:nth-child(5) .delivery-card {
  animation-delay: 0.3s;
}

.delivery-item:nth-child(6) .delivery-card {
  animation-delay: 0.35s;
}

@keyframes slideInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
