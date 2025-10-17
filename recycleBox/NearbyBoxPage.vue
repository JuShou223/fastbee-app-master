<template>
  <view class="page">
    <!-- 地图区域 -->
    <map id="map" class="inmap" :longitude="userLng" :latitude="userLat" :markers="markers" :scale="mapScale"
      :show-location="true" @markertap="markertap" @regionchange="regionchange" style="width: 100%">
      <!-- <cover-view class="corn" @tap="colist">列表模式</cover-view> -->
    </map>

    <!-- 底部信息区域 -->
    <view class="block-btm" :class="{ 'iphonX': isIpx }">
      <!-- 导航按钮 -->
      <view class="icon-dh" @tap="goLocation">
        <image src="/static/hws/icon-dh.png" mode="aspectFill" />
        <text>导航</text>
      </view>

      <!-- 设备详情信息 -->
      <view class="detail">
        <view class="tit">{{ deviceName }}</view>

        <view class="txt" v-if="contactPhone">
          <text class="deviceCode" style="padding-left: 50rpx">
            客服电话：{{ contactPhone }}
          </text>
        </view>

        <view class="txt" v-if="remark">
          <text class="deviceCode" style="padding-left: 50rpx; color: #ff0000">
            {{ remark }}
          </text>
        </view>

        <view class="txt">
          <text class="icon">📍</text>
          {{ formatDistance(distanceValue) }}km
          <text class="deviceCode">{{ detailAddress }}</text>
        </view>

        <view class="txt">
          <text class="icon">🕐</text>
          周一至周日 08:30 - 21:00
          <text class="deviceCode">编码：{{ deviceCode }}</text>
        </view>
      </view>

      <!-- 回收物品类型列表 -->
      <view class="listype">
        <view class="items" v-for="(item, index) in typelist" :key="index">
          <image v-if="item.icon" class="icon" mode="aspectFill"
            :src="item.icon + '?x-oss-process=image/resize,w_70/auto-orient,1/quality,q_80'" />
          <image v-else class="icon" mode="aspectFill" :src="`/static/hws/icon-t${item.code}.png`" />

          <view class="title">
            <text class="name" :class="{ 'color': item.overflowDegree > 100 }">
              {{ item.name }}
            </text>
            <text class="overflowDegree">
              {{ item.overflowDegree > 100 ? '已满' : item.overflowDegree + '%' }}
            </text>
          </view>

          <text class="sub">{{ (item.price / 100) }}元/{{ item.unit }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      isIpx: false,
      userLng: 121.4737,
      userLat: 31.2304,
      mapScale: 14,
      deviceName: "智能回收箱-南京路店",
      deviceStatus: "y",
      distanceValue: 0.85,
      typelist: [],
      markers: [],
      remark: "纸类暂不可投递",
      contactPhone: "400-800-1234",
      deviceCode: "REC-20250922-001",
      detailAddress: "上海市黄浦区南京东路300号",
      naviLng: 121.4740,
      naviLat: 31.2306,
      mapCtx: null
    }
  },

  onReady() {
    this.mapCtx = uni.createMapContext('map')
  },

  onLoad() {
    this.checkIsIpx()
    this.mockData()
  },

  methods: {
    // mock 假数据
    mockData() {
      this.typelist = [
        { code: "01", name: "塑料瓶", unit: "kg", price: 30, overflowDegree: 60, icon: "" },
        { code: "02", name: "纸类", unit: "kg", price: 50, overflowDegree: 120, icon: "" },
        { code: "03", name: "纺织物", unit: "kg", price: 80, overflowDegree: 40, icon: "" }
      ]

      this.markers = [
        {
          id: 1,
          latitude: 31.2306,
          longitude: 121.4740,
          title: "智能回收箱-南京路店",
          distanceValue: 0.85,
          iconPath: "/static/hws/icon-machine2.png",
          width: 32,
          height: 32
        },
        {
          id: 2,
          latitude: 31.2320,
          longitude: 121.4755,
          title: "智能回收箱-人民广场店",
          distanceValue: 1.2,
          iconPath: "/static/hws/icon-machine2.png",
          width: 32,
          height: 32
        }
      ]
    },

    checkIsIpx() {
      const systemInfo = uni.getSystemInfoSync()
      this.isIpx = systemInfo.model.includes('iPhone X') ||
        systemInfo.model.includes('iPhone 11') ||
        systemInfo.model.includes('iPhone 12') ||
        systemInfo.model.includes('iPhone 13') ||
        systemInfo.model.includes('iPhone 14') ||
        systemInfo.screenHeight >= 812
    },

    goLocation() {
      uni.openLocation({
        longitude: Number(this.naviLng),
        latitude: Number(this.naviLat),
        scale: 18,
        name: this.deviceName,
        address: ""
      })
    },

    regionchange(e) {
      // 保留方法，但 mock 下不做请求
      console.log("regionchange:", e.type)
    },

    markertap(e) {
      const markerId = e.detail.markerId || e.markerId

      console.log("点击了 marker:", markerId, e)
      // 模拟切换不同设备详情
      if (markerId === 2) {
        this.deviceName = "智能回收箱-人民广场店"
        this.deviceCode = "REC-20250922-002"
        this.detailAddress = "上海市黄浦区人民广场99号"
        this.naviLng = 121.4755
        this.naviLat = 31.2320
        this.remark = "塑料暂不可投递"
        this.distanceValue = 1.2
      } else {
        this.deviceName = "智能回收箱-南京路店"
        this.deviceCode = "REC-20250922-001"
        this.detailAddress = "上海市黄浦区南京东路300号"
        this.naviLng = 121.4740
        this.naviLat = 31.2306
        this.remark = "纸类暂不可投递"
        this.distanceValue = 0.85
      }
    },

    colist() {
      uni.navigateTo({ url: './list' })
    },

    formatDistance(distance) {
      if (!distance) return '0'
      return Number(distance).toFixed(2)
    }
  }
}
</script>

<style lang="scss" scoped>
/* 样式保持不变 */
.page {
  box-sizing: border-box;
  color: #333;
  font-size: 28rpx;
  height: 100vh;
  overflow: hidden;
  padding-bottom: 600rpx;
}

.inmap {
  background: #e0e0e0;
  height: 100%;
  position: relative;
  z-index: 2;

  .corn {
    background: #fff;
    border: 2rpx solid #e0e0e0;
    border-radius: 50px 0 0 50px;
    box-shadow: 0 0 16rpx rgba(0, 0, 0, 0.1);
    font-size: 26rpx;
    padding: 14rpx 20rpx;
    position: absolute;
    right: 0;
    top: 30rpx;
  }
}

.block-btm {
  background-color: #fff;
  bottom: 0;
  height: 600rpx;
  left: 0;
  overflow: hidden;
  position: fixed;
  width: 100%;
  z-index: 5;

  &.iphonX {
    bottom: 10rpx;
  }

  .icon-dh {
    background: #fff;
    border-radius: 50%;
    box-sizing: border-box;
    height: 120rpx;
    padding-top: 20rpx;
    position: absolute;
    right: 30rpx;
    text-align: center;
    top: -20rpx;
    width: 120rpx;
    z-index: 1;

    image {
      height: 60rpx;
      width: 60rpx;
    }

    text {
      color: #999;
      display: block;
      font-size: 22rpx;
      text-align: center;
    }
  }
}

.detail {
  background: #fff;
  border-bottom: 2rpx solid #e0e0e0;
  padding: 30rpx;

  .tit {
    font-size: 30rpx;
    margin-bottom: 20rpx;
  }

  .txt {
    color: #666;
    font-size: 26rpx;
    margin-bottom: 10rpx;

    .icon {
      margin-right: 10rpx;
      vertical-align: -6rpx;
    }

    .deviceCode {
      display: inline-block;
      padding-left: 5rpx;
    }
  }

  .status {
    border: 2rpx solid #f08300;
    border-radius: 50px;
    color: #f08300;
    display: inline-block;
    font-size: 20rpx;
    margin-left: 20rpx;
    padding: 6rpx 20rpx;

    &.close {
      border-color: #ff7b00;
      color: #ff7b00;
    }
  }
}

.listype {
  box-sizing: border-box;
  min-height: 300rpx;
  padding: 40rpx 30rpx 0;

  .items {
    box-sizing: border-box;
    display: inline-block;
    min-width: 33.33%;
    padding-bottom: 40rpx;

    .icon {
      float: left;
      height: 65rpx;
      margin-right: 12rpx;
      width: 65rpx;
    }

    .title {
      display: inline-block;
    }

    .name {
      font-size: 24rpx;

      &.color {
        color: #999;
      }
    }

    .sub {
      color: #999;
      display: block;
      font-size: 22rpx;
    }

    .overflowDegree {
      background: #f08300;
      border: 2rpx solid #f08300;
      border-radius: 10px;
      color: #fff;
      font-size: 18rpx;
      padding: 2rpx;
    }
  }
}
</style>
