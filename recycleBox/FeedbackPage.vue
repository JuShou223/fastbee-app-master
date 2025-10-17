<template>
  <view class="page-content">
    <!-- 客服联系方式 -->
    <view class="contact-section">
      <view class="contact-card phone-service" @click="callCustomerService">
        <view class="contact-icon">📞</view>
        <view class="contact-info">
          <view class="contact-title">电话客服</view>
          <view class="contact-detail">4006868272</view>
        </view>
      </view>

      <view class="contact-card online-service" @click="contactOnlineService">
        <view class="contact-icon">💬</view>
        <view class="contact-info">
          <view class="contact-title">在线客服</view>
          <view class="contact-detail">周一至周日 9:00-21:01</view>
        </view>
      </view>
    </view>

    <!-- 常见问题反馈 -->
    <view class="feedback-section">
      <view class="section-title">常见问题反馈</view>

      <view class="feedback-list">
        <view v-for="issue in commonIssues" :key="issue.id" class="feedback-item" @click="selectIssue(issue.id)">
          <text class="issue-text">{{ issue.text }}</text>
          <view class="radio-button" :class="{ selected: selectedIssues.includes(issue.id) }">
            <view class="radio-inner"></view>
          </view>
        </view>
      </view>
    </view>

    <!-- 备注说明 -->
    <view class="note-section">
      <view class="note-title">备注说明</view>
      <textarea v-model="noteText" class="note-textarea" placeholder="请详细描述您遇到的问题..." :maxlength="500"></textarea>
      <view class="note-tip">
        提交投诉后，24小时内会有专人联系解决，敬请谅解。
      </view>
    </view>

    <!-- 操作按钮 -->
    <view class="action-buttons">
      <view class="submit-btn" @click="submitFeedback">
        提交反馈
      </view>
      <view class="history-btn" @click="viewHistory">
        反馈记录
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'FeedbackPage',
  data() {
    return {
      selectedIssues: [],
      noteText: '',
      commonIssues: [
        { id: 'terminal', text: '终端闪退' },
        { id: 'weight', text: '称重不准' },
        { id: 'record', text: '投递没有记录' },
        { id: 'withdraw', text: '提现没有到账' },
        { id: 'points', text: '积分与实际不符' },
        { id: 'full', text: '机器溢满' },
        { id: 'other', text: '其他' }
      ]
    }
  },
  methods: {
    selectIssue(issueId) {
      const index = this.selectedIssues.indexOf(issueId);
      if (index > -1) {
        this.selectedIssues.splice(index, 1);
      } else {
        this.selectedIssues.push(issueId);
      }
    },
    submitFeedback() {
      if (this.selectedIssues.length === 0 && !this.noteText.trim()) {
        uni.showToast({
          title: '请选择问题类型或填写备注说明',
          icon: 'none'
        });
        return;
      }

      // 提交反馈逻辑
      console.log('提交反馈:', {
        issues: this.selectedIssues,
        note: this.noteText
      });

      uni.showToast({
        title: '反馈提交成功，我们会在24小时内联系您！',
        icon: 'success'
      });

      setTimeout(() => {
        uni.navigateBack();
      }, 1500);
    },
    viewHistory() {
      uni.showToast({
        title: '查看反馈记录',
        icon: 'none'
      });
    },
    goBack() {
      uni.navigateBack();
    },
    callCustomerService() {
      uni.makePhoneCall({
        phoneNumber: '4006868272'
      });
    },
    contactOnlineService() {
      uni.showToast({
        title: '正在连接在线客服...',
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

/* 客服联系方式 */
.contact-section {
  display: flex;
  gap: 32rpx;
  padding: 40rpx;
  background: linear-gradient(135deg, #FF9500, #FF6B35);
}

.contact-card {
  flex: 1;
  background-color: rgba(255, 255, 255, 0.2);
  border: 4rpx solid rgba(255, 255, 255, 0.3);
  border-radius: 24rpx;
  padding: 40rpx;
  display: flex;
  align-items: center;
  gap: 24rpx;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
}

.contact-card:active {
  background-color: rgba(255, 255, 255, 0.3);
  transform: translateY(-4rpx);
}

.contact-icon {
  font-size: 48rpx;
  width: 80rpx;
  height: 80rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 16rpx;
}

.contact-info {
  flex: 1;
}

.contact-title {
  font-size: 32rpx;
  font-weight: 600;
  margin-bottom: 8rpx;
}

.contact-detail {
  font-size: 28rpx;
  opacity: 0.9;
}

/* 常见问题反馈 */
.feedback-section {
  background-color: #fff;
  margin: 32rpx 0;
  padding: 40rpx;
}

.section-title {
  font-size: 36rpx;
  font-weight: 600;
  color: #333;
  margin: 0 0 40rpx 0;
}

.feedback-list {
  display: flex;
  flex-direction: column;
  gap: 2rpx;
}

.feedback-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 32rpx 0;
  border-bottom: 2rpx solid #f0f0f0;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.feedback-item:active {
  background-color: #f8f8f8;
}

.feedback-item:last-child {
  border-bottom: none;
}

.issue-text {
  font-size: 32rpx;
  color: #333;
  font-weight: 500;
}

.radio-button {
  width: 40rpx;
  height: 40rpx;
  border: 4rpx solid #ddd;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.radio-button.selected {
  border-color: #FF9500;
  background-color: #FF9500;
}

.radio-inner {
  width: 16rpx;
  height: 16rpx;
  background-color: white;
  border-radius: 50%;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.radio-button.selected .radio-inner {
  opacity: 1;
}

/* 备注说明 */
.note-section {
  background-color: #fff;
  margin: 32rpx 0;
  padding: 40rpx;
}

.note-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
  margin: 0 0 32rpx 0;
}

.note-textarea {
  width: 100%;
  min-height: 240rpx;
  padding: 24rpx;
  border: 2rpx solid #ddd;
  border-radius: 16rpx;
  font-size: 28rpx;
  font-family: inherit;
  resize: none;
  outline: none;
  transition: border-color 0.2s ease;
  box-sizing: border-box;
}

.note-textarea:focus {
  border-color: #FF9500;
}

.note-tip {
  font-size: 24rpx;
  color: #999;
  margin-top: 24rpx;
  line-height: 1.4;
}

/* 操作按钮 */
.action-buttons {
  display: flex;
  flex-direction: column;
  padding: 0 40rpx;
  width: 100%;
  box-sizing: border-box;
}

.submit-btn,
.history-btn {
  padding: 32rpx 64rpx;
  margin-bottom: 24rpx;
  border: none;
  border-radius: 50rpx;
  font-size: 32rpx;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
}

.submit-btn {
  background: linear-gradient(135deg, #FF9500, #FF6B35);
  color: white;
  box-shadow: 0 8rpx 24rpx rgba(255, 149, 0, 0.3);
}

.submit-btn:active {
  transform: translateY(-4rpx);
  box-shadow: 0 12rpx 32rpx rgba(255, 149, 0, 0.4);
}

.history-btn {
  background: linear-gradient(135deg, #FF9500, #FF6B35);
  color: white;
  box-shadow: 0 8rpx 24rpx rgba(255, 149, 0, 0.3);
}

.history-btn:active {
  transform: translateY(-4rpx);
  box-shadow: 0 12rpx 32rpx rgba(255, 149, 0, 0.4);
}
</style>