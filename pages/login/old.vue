<!-- Page2 -->
<template>
  <view class="login-page">
    <!-- Logo区域 -->
    <view class="logo-section">
      <view class="logo-container">
        <view class="logo-icon">
          <view class="recycle-icon">♻️</view>
        </view>
        <view class="logo-text">
          <view class="brand-name">猴卫士智能回收机</view>
          <view class="brand-subtitle">MONKEY GUARD</view>
        </view>
      </view>
    </view>

    <!-- 登录表单区域 -->
    <view class="form-section">
      <view class="form-title">账号登录</view>

      <view class="form-container">
        <!-- 用户名输入 -->
        <view class="input-group">
          <view class="input-icon">
            <text class="icon">👤</text>
          </view>
          <input type="text" v-model="username" placeholder="fastbee" class="form-input" />
        </view>

        <!-- 密码输入 -->
        <view class="input-group">
          <view class="input-icon">
            <text class="icon">🔒</text>
          </view>
          <input type="password" v-model="password" placeholder="••••••" class="form-input" />
        </view>

        <!-- 验证码输入 -->
        <view class="input-group captcha-group">
          <view class="input-icon">
            <text class="icon">💎</text>
          </view>
          <input type="text" v-model="captcha" placeholder="请输入验证码" class="form-input captcha-input" />
          <view class="captcha-image" @click="refreshCaptcha">
            <canvas canvas-id="captchaCanvas" style="width: 240rpx; height: 80rpx;"></canvas>
          </view>
        </view>

        <!-- 登录按钮 -->
        <button class="login-btn" @click="handleLogin">
          登录
        </button>

        <!-- 演示账号和注册 -->
        <view class="login-footer">
          <text class="demo-account">演示账号: fastbee 123456</text>
          <text class="register-link" @click="handleRegister">现在注册</text>
        </view>
      </view>
    </view>

    <!-- 底部协议 -->
    <view class="agreement-section">
      <label class="agreement-checkbox">
        <checkbox :checked="agreeTerms" @change="agreeTerms = $event.detail.value[0]" />
        <view class="checkmark"></view>
        <view class="agreement-text">
          已阅读并同意
          <text class="agreement-link" @click="handleAgreement">服务协议</text>
          与
          <text class="agreement-link" @click="handlePrivacy">隐私政策</text>
        </view>
      </label>
    </view>

    <!-- 版权信息 -->
    <view class="copyright">
      Copyright © 2022-2023 猴卫士智能回收机 All Rights Reserved.
    </view>
  </view>
</template>

<script>
export default {
  name: 'LoginPage',
  data() {
    return {
      username: 'fastbee',
      password: '',
      captcha: '',
      agreeTerms: false,
      captchaCode: ''
    }
  },
  mounted() {
    this.generateCaptcha();
  },
  methods: {
    generateCaptcha() {
      const ctx = uni.createCanvasContext('captchaCanvas', this);
      const chars = 'ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz2345678';
      let code = '';

      // 清空画布
      ctx.clearRect(0, 0, 240, 80);

      // 设置背景
      ctx.setFillStyle('#f0f0f0');
      ctx.fillRect(0, 0, 240, 80);

      // 生成验证码
      for (let i = 0; i < 4; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        code += char;

        ctx.setFillStyle(`hsl(${Math.random() * 360}, 70%, 50%)`);
        ctx.setFontSize(40);
        ctx.fillText(char, 40 + i * 40, 50);
      }

      // 添加干扰线
      for (let i = 0; i < 3; i++) {
        ctx.setStrokeStyle(`hsl(${Math.random() * 360}, 50%, 50%)`);
        ctx.beginPath();
        ctx.moveTo(Math.random() * 240, Math.random() * 80);
        ctx.lineTo(Math.random() * 240, Math.random() * 80);
        ctx.stroke();
      }

      ctx.draw();
      this.captchaCode = code;
    },

    refreshCaptcha() {
      this.generateCaptcha();
      this.captcha = '';
    },

    handleLogin() {
      if (!this.agreeTerms) {
        uni.showToast({
          title: '请先同意服务协议和隐私政策',
          icon: 'none'
        });
        return;
      }

      if (!this.username || !this.password) {
        uni.showToast({
          title: '请输入用户名和密码',
          icon: 'none'
        });
        return;
      }

      if (this.captcha.toLowerCase() !== this.captchaCode.toLowerCase()) {
        uni.showToast({
          title: '验证码错误',
          icon: 'none'
        });
        this.refreshCaptcha();
        return;
      }

      // 模拟登录成功
      uni.showToast({
        title: '登录成功！',
        icon: 'success'
      });

      // 跳转到首页
      uni.reLaunch({
        url: '/pages/index/index'
      });
    },

    handleRegister() {
      uni.showToast({
        title: '注册功能暂未开放',
        icon: 'none'
      });
    },

    handleAgreement() {
      uni.showToast({
        title: '查看服务协议',
        icon: 'none'
      });
    },

    handlePrivacy() {
      uni.showToast({
        title: '查看隐私政策',
        icon: 'none'
      });
    }
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #f08300 0%, #FF6B35 100%);
  display: flex;
  flex-direction: column;
  padding: 0;
}

/* Logo区域 */
.logo-section {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 120rpx 40rpx 80rpx;
}

.logo-container {
  display: flex;
  align-items: center;
  gap: 32rpx;
  color: white;
}

.logo-icon {
  width: 160rpx;
  height: 160rpx;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 6rpx solid rgba(255, 255, 255, 0.3);
}

.recycle-icon {
  font-size: 80rpx;
  filter: drop-shadow(0 4rpx 8rpx rgba(0, 0, 0, 0.2));
}

.logo-text {
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.brand-name {
  font-size: 56rpx;
  font-weight: 700;
  text-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.2);
}

.brand-subtitle {
  font-size: 32rpx;
  font-weight: 500;
  opacity: 0.9;
  letter-spacing: 4rpx;
}

/* 表单区域 */
.form-section {
  background-color: #f5f5f5;
  border-radius: 48rpx 48rpx 0 0;
  padding: 64rpx 48rpx;
  flex: 2;
}

.form-title {
  font-size: 48rpx;
  font-weight: 600;
  color: #333;
  margin: 0 0 64rpx 0;
}

.form-container {
  display: flex;
  flex-direction: column;
  gap: 40rpx;
}

/* 输入框组 */
.input-group {
  position: relative;
  display: flex;
  align-items: center;
  background-color: white;
  border-radius: 24rpx;
  border: 4rpx solid #eee;
  transition: border-color 0.2s ease;
}

.input-group:focus-within {
  border-color: #f08300;
}

.input-icon {
  width: 96rpx;
  height: 96rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
  font-size: 36rpx;
}

.form-input {
  flex: 1;
  padding: 24rpx 32rpx 24rpx 0;
  border: none;
  outline: none;
  font-size: 32rpx;
  color: #333;
  background: transparent;
  height: 96rpx;
}

.form-input::placeholder {
  color: #999;
}

/* 验证码特殊样式 */
.captcha-group {
  padding-right: 16rpx;
}

.captcha-input {
  flex: 1;
}

.captcha-image {
  width: 240rpx;
  height: 80rpx;
  border-radius: 12rpx;
  overflow: hidden;
  cursor: pointer;
  border: 2rpx solid #ddd;
}

/* 登录按钮 */
.login-btn {
  width: 100%;
  padding: 32rpx;
  background: linear-gradient(135deg, #f08300, #FF6B35);
  color: white;
  border: none;
  border-radius: 24rpx;
  font-size: 36rpx;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 8rpx 24rpx rgba(255, 149, 0, 0.3);
  margin-top: 16rpx;
}

.login-btn:hover {
  transform: translateY(-4rpx);
  box-shadow: 0 12rpx 32rpx rgba(255, 149, 0, 0.4);
}

.login-btn:active {
  transform: translateY(0);
}

/* 登录页脚 */
.login-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 32rpx;
}

.demo-account {
  font-size: 28rpx;
  color: #666;
}

.register-link {
  font-size: 28rpx;
  color: #f08300;
  text-decoration: none;
  font-weight: 500;
}

.register-link:active {
  text-decoration: underline;
}

/* 协议区域 */
.agreement-section {
  padding: 40rpx 48rpx 32rpx;
  background-color: #f5f5f5;
}

.agreement-checkbox {
  display: flex;
  align-items: center;
  gap: 16rpx;
  cursor: pointer;
  font-size: 28rpx;
  color: #666;
}

.agreement-checkbox checkbox {
  transform: scale(0.8);
  margin-right: -16rpx;
}

.checkmark {
  width: 36rpx;
  height: 36rpx;
  border: 4rpx solid #ddd;
  border-radius: 8rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.agreement-text {
  line-height: 1.4;
}

.agreement-link {
  color: #f08300;
  text-decoration: none;
}

.agreement-link:active {
  text-decoration: underline;
}

/* 版权信息 */
.copyright {
  text-align: center;
  padding: 32rpx 48rpx 48rpx;
  font-size: 24rpx;
  color: #999;
  background-color: #f5f5f5;
}
</style>