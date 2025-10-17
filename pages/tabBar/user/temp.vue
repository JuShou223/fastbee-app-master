<template>
  <view class="page-content">
    <!-- 用户信息卡片 -->
    <view class="user-card">
      <view class="user-info">
        <view class="user-type">
          <text class="wechat-user">微信用户</text>
          <text class="normal-user">正常用户</text>
        </view>
        <view class="user-phone">{{ profile.nickName }}</view>
        <view class="qr-code">⚏</view>
      </view>
      <view class="user-avatar">
        <image style="width: 100%;height: 100%;" :src="avatarUrl ? avatarUrl : '/static/avatar.png'" radius="5"
          width="50" height="50"></image>
      </view>
    </view>

    <!-- 积分统计 -->
    <view class="stats-section profile-stats">
      <view class="stat-item">
        <view class="stat-title">当前积分</view>
        <view class="stat-value">{{ currentPoints }}</view>
        <view class="stat-sub">待入账积分 {{ pendingPoints }}</view>
      </view>
      <view class="stat-divider"></view>
      <view class="stat-item">
        <view class="stat-title">环保奖励金(元)</view>
        <view class="stat-value">{{ rewardMoney }}</view>
        <view class="stat-sub">投递次数 {{ deliveryCount }}</view>
      </view>
    </view>

    <!-- 功能菜单列表 -->
    <view class="menu-list" scroll-y="true">
      <view v-for="menu in profileMenus" :key="menu.id" class="menu-item" @click="handleMenuClick(menu.id)">
        <view class="menu-icon">{{ menu.icon }}</view>
        <text class="menu-label">{{ menu.label }}</text>
        <text class="menu-arrow">❯</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'ProfilePage',
  props: {
    currentPoints: {
      type: Number,
      default: 0
    },
    pendingPoints: {
      type: Number,
      default: 17
    },
    rewardMoney: {
      type: Number,
      default: 0
    },
    deliveryCount: {
      type: Number,
      default: 2
    }
  },
  data() {
    return {
      avatarUrl: '', // 头像
      // 扫码模态窗
      modal: {
        show: false,
        showConfirmButton: false,
        content: ''
      },
      wxStatus: false,
      scanJson: {}, // 扫码获取的Json
      // 退出模态窗
      show: false,
      isTopShow: false, // 顶部弹出层
      isUnsubscribe: false, // 是否注销账号
      isBindWeChart: false, // 是否绑定微信
      isVipModel: false, // 是否会员升级
      profileMenus: [
        {
          id: 'points',
          icon: '🏆',
          label: '我的积分'
        },
        {
          id: 'info',
          icon: '👤',
          label: '完善信息'
        },
        {
          id: 'card',
          icon: '💳',
          label: '绑定IC卡'
        },
        {
          id: 'orders',
          icon: '📋',
          label: '上门订单'
        },
        {
          id: 'about',
          icon: '👥',
          label: '关于我们'
        },
        {
          id: 'help',
          icon: '❓',
          label: '帮助中心'
        },
        {
          id: 'settings',
          icon: '⚙️',
          label: '设置'
        },
        {
          id: 'address',
          icon: '📍',
          label: '收货地址'
        },
        {
          id: 'admin',
          icon: '👨‍💼',
          label: '管理员登录'
        },
        {
          id: 'vehicle',
          icon: '🚛',
          label: '车辆轨迹登录'
        },
        {
          id: 'login',
          icon: '🔑',
          label: '登录页面'
        }
      ]
    }
  },
  onShow() {
    this.getProfile();
    // #ifdef MP-WEIXIN
    if (typeof this.$mp.page.getTabBar === 'function') {
      this.$mp.page.getTabBar((tabBar) => {
        tabBar.onPageShow('mine', this.profile)
      })
    }
    // #endif
  },
  methods: {
    handleMenuClick(menuId) {
      if (menuId === 'login') {
        uni.navigateTo({
          url: '/pages/login/login'
        });
        return;
      }
      this.$emit('menu-click', menuId)
    },
    goBack() {
      uni.navigateBack();
    },
    // 退出系统
    handleExit() {
      this.show = true;
    },
    // 取消退出系统
    cancelExit() {
      this.show = false;
    },
    // 确认退出系统
    confirmExit() {
      logout().then(() => {
        this.clearToken();
        // 跳转
        uni.reLaunch({
          url: '/pages/login/index'
        });
      });
    },
    //移动端微信解绑
    handleAppSecureBind() {
      uni.navigateTo({
        url: '/pagesB/user/secureBind'
      });
    },
    gotoAccount() {
      uni.$u.route('/pagesB/user/account');
    },
    // 添加设备
    gotoAddDevice() {
      this.isTopShow = false;
      uni.navigateTo({
        url: '/pagesA/list/home/deviceAdd'
      });
    },
    // 关联设备
    gotoRelateDevice() {
      this.isTopShow = false;
      uni.navigateTo({
        url: '/pagesA/list/home/deviceRelate'
      });
    },
    gotoEmulator() {
      uni.navigateTo({
        url: '/pagesB/list/user/message'
      });
    },

    //设备分组
    gotoGroup() {
      uni.navigateTo({
        url: '/pagesB/user/deviceGroup/index'
      });
    },
    // 清除token
    clearToken() {
      uni.setStorageSync('token', '');
    },
    getProfile() {
      // 调用用户信息接口
      this.$api.common.getProfile().then(res => {
        //存储用户信息,TODO 需要调用一次，不然其他页面调用返回空
        uni.$u.vuex('profile', res.data);
        this.avatarUrl = this.profile.avatar && projectConfig.baseUrl + this.profile.avatar;
        this.wxStatus = res.wxBind;
      }).catch(err => {
        this.$u.toast(err.msg);
      });
    },
    // 打开顶部弹窗
    openTop() {
      this.isTopShow = true;
    },
    // 关闭顶部弹窗
    closeTop() {
      this.isTopShow = false;
    },
    /***************************************扫码关联设备***********************************************/
    // 模态窗确定
    confirm() {
      this.cancel();
      let form = {
        deviceNumberAndProductIds: [{
          deviceNumber: this.scanJson.deviceNumber,
          productId: this.scanJson.productId
        }],
        userId: this.profile.userId
      };
      deviceRelateUser(form).then(res => {
        if (res.code == 200) {
          uni.showToast({
            icon: 'success',
            title: '保存成功'
          });
          this.isTopShow = false;
        } else {
          this.modal = {
            show: true,
            showConfirmButton: false,
            content: '发生错误：' + res.msg
          };
        }
      });
    },
    // 模态窗取消
    cancel() {
      this.modal = {
        show: false,
        showConfirmButton: false,
        content: ''
      };
    },
    // 扫码
    openScan() {
      // #ifndef MP-WEIXIN || APP-PLUS
      uni.showToast({
        icon: 'none',
        title: '扫码只支持App和小程序'
      });
      return;
      // #endif

      // 允许从相机和相册扫码
      uni.scanCode({
        success: res => {
          console.log('条码类型：' + res.scanType);
          console.log('条码内容：' + res.result);
          if (res.result.substr(0, 1) != '{') {
            console.log('坑点：解析二维码后第一个位置包含一个特殊字符，大部分编译器和调试工具识别不了这个特殊字符');
            res.result = res.result.substring(1);
          }
          // 解析JSON
          try {
            this.scanJson = JSON.parse(res.result);
            // type=1 代表扫码关联设备
            if (this.scanJson.type == 1) {
              this.modal = {
                show: true,
                showConfirmButton: true,
                content: '【设备编号:' + this.scanJson.deviceNumber + ', 产品名称:' + this
                  .scanJson.productName + '】确定添加吗？'
              };
              return;
            }
            uni.showToast({
              icon: 'none',
              title: '解析二维码后，找不到对应处理类型'
            });
          } catch (error) {
            uni.showToast({
              icon: 'none',
              title: '解析二维码错误，格式不正确'
            });
          }
        }
      });
    },
    // 注销账户
    handleUnsubscribe() {
      this.isUnsubscribe = true;
    },
    //跳转密码修改
    gotoResetPsd() {
      /*uni.navigateTo({
        url:"/pagesB/user/resetPsd"
      })*/
      uni.$u.route('/pagesB/user/resetPsd');
    },
    confirmUnsubscribe() {
      logout().then(() => {
        this.clearToken();
        // 跳转
        uni.reLaunch({
          url: '/pages/login/index'
        });
      });
    },
    //跳转个人信息
    handleToAvatar() {
      const source = {
        album: '从手机相册选择',
        camera: '拍照',
      };
      const success = ({ tempFilePaths: a, tempFiles: b }) => {
        const image = a ? a[0] : b[0].path;
        uni.$u.route('/pagesB/user/avatar', { url: image });
      };
      const _uploadImage = (type) => {
        const sizeType = ['original', 'compressed'];
        uni.chooseImage({
          count: 1,
          sizeType,
          sourceType: [type],
          success
        });
      }
      const list = Object.entries(source);
      // #ifdef H5
      _uploadImage(list[0][0]);
      return;
      // #endif
      uni.showActionSheet({
        itemList: list.map(v => v[1]),
        success: async ({ tapIndex: i }) => {
          // #ifdef APP-PLUS
          const permissionID = list[i][0] === 'album' ? 'READ_EXTERNAL_STORAGE' : 'CAMERA';
          let result = await this.$store.dispatch("permission/requestPermissions", permissionID);
          if (result !== 1) return;
          // #endif
          _uploadImage(list[i][0]);
        }
      });
    },
    // 开通会员
    handleVipUpgrade() {
      this.isVipModel = true;
    },
    // 解绑微信
    handleUnbindWeChart() {
      uni.navigateTo({
        url: '/pagesB/user/secureBind'
      });
    },
    // 绑定微信
    handleBindWeChart() {
      this.isBindWeChart = true;
    },
    confirmBindWeChart() {
      this.isBindWeChart = false;
      let that = this;
      uni.login({
        provider: 'weixin',
        success: function (res) {
          if (res) {
            console.log('用户授权成功');
            // #ifdef APP-PLUS
            const params = {
              sourceClient: 'wechat_open_mobile',
              openId: res.authResult.openid,
              unionId: res.authResult.unionid,
            }
            // #endif
            // #ifdef MP-WEIXIN
            const params = {
              code: res.code,
              sourceClient: 'wechat_open_mini_program',
            }
            // #endif
            wechatBind(params).then(res => {
              if (res.code == 200) {
                uni.showToast({
                  icon: 'none',
                  title: '绑定成功！',
                });
                that.getProfile();
              } else {
                uni.$u.toast(res.msg);
              }
            }).catch(err => {
              console.log(err);
            });
          }
        }
      })
    }
  }
}
</script>

<style scoped>
.page-content {
  padding-bottom: 160rpx;
  background-color: #f5f5f5;
  min-height: 100vh;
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

/* 个人中心头部 */
.profile-header {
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

.profile-title {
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

/* 用户信息卡片 */
.user-card {
  background: linear-gradient(135deg, #FF9500, #FF6B35);
  margin: 32rpx;
  border-radius: 32rpx;
  padding: 48rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: white;
}

.user-info {
  flex: 1;
}

.user-type {
  display: flex;
  align-items: center;
  gap: 16rpx;
  margin-bottom: 24rpx;
}

.wechat-user {
  font-size: 32rpx;
  font-weight: 500;
}

.vip-badge {
  font-size: 28rpx;
}

.normal-user {
  background-color: rgba(255, 255, 255, 0.2);
  padding: 8rpx 24rpx;
  border-radius: 24rpx;
  font-size: 24rpx;
  font-weight: 500;
}

.user-phone {
  font-size: 36rpx;
  font-weight: 600;
  margin-bottom: 16rpx;
}

.qr-code {
  font-size: 40rpx;
}

.user-avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.avatar-placeholder {
  font-size: 48rpx;
  color: rgba(255, 255, 255, 0.8);
}

/* 积分统计 */
.stats-section {
  display: flex;
  background-color: #fff;
  margin: 16rpx 0;
  padding: 48rpx 0;
}

.profile-stats {
  margin: 32rpx;
  border-radius: 24rpx;
}

.stat-item {
  flex: 1;
  text-align: center;
}

.stat-title {
  font-size: 28rpx;
  color: #666;
  margin-bottom: 24rpx;
}

.stat-value {
  font-size: 64rpx;
  font-weight: 600;
  color: #FF9500;
  margin-bottom: 16rpx;
}

.stat-sub {
  font-size: 24rpx;
  color: #999;
}

.stat-divider {
  width: 2rpx;
  background-color: #eee;
  margin: 0 32rpx;
}

/* 功能菜单列表 */
.menu-list {
  background-color: #fff;
  margin: 32rpx;
  border-radius: 24rpx;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 32rpx 40rpx;
  border-bottom: 2rpx solid #f0f0f0;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.menu-item:active {
  background-color: #f8f8f8;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-icon {
  width: 48rpx;
  height: 48rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 32rpx;
  font-size: 32rpx;
  color: #666;
}

.menu-label {
  flex: 1;
  font-size: 32rpx;
  color: #333;
  font-weight: 500;
}

.menu-arrow {
  font-size: 28rpx;
  color: #ccc;
}
</style>